import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showToast } from "../../features/app/ui/toast/toastSlice";
import {
  approveHospitalById,
  getCurrentPlatformUser,
  getHospitalManagerIdentityUrl,
  getHospitalOwnershipDocUrl,
  getPendingHospitals,
  rejectHospitalById,
} from "../../api/hospitals.api";

const STATUS_FILTERS = ["ALL", "pending", "approved", "rejected"];
const ADMIN_ROLES = ["superAdmin", "platformAdmin"];

function normalizeStatus(raw) {
  const s = String(raw || "pending").toLowerCase();
  if (s === "approved") return "approved";
  if (s === "rejected") return "rejected";
  return "pending";
}

function formatStatusLabel(status) {
  const s = normalizeStatus(status);
  if (s === "approved") return "Approved";
  if (s === "rejected") return "Rejected";
  return "Pending";
}

export default function HospitalsPage() {
  const dispatch = useDispatch();
  const lang = useSelector((state) => state.lang?.current || "ar");

  const [role, setRole] = useState(null);
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [loadingList, setLoadingList] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [docLoadingKey, setDocLoadingKey] = useState("");
  const [docUrls, setDocUrls] = useState({});
  const [errorMsg, setErrorMsg] = useState("");

  const isPlatformAdmin = ADMIN_ROLES.includes(role);

  const notify = useCallback(
    (message, severity = "success") => {
      dispatch(showToast({ message, severity }));
    },
    [dispatch],
  );

  const loadCurrentRole = useCallback(async () => {
    try {
      const res = await getCurrentPlatformUser();
      const currentRole = res?.data?.account?.role || null;
      setRole(currentRole);
      return currentRole;
    } catch {
      setRole(null);
      return null;
    }
  }, []);

  const fetchHospitals = useCallback(
    async (keepId = null) => {
      setLoadingList(true);
      setErrorMsg("");
      try {
        const res = await getPendingHospitals();
        const list = Array.isArray(res?.data?.hospitals)
          ? res.data.hospitals
          : [];
        setHospitals(list);

        if (list.length === 0) {
          setSelectedHospital(null);
          return;
        }

        const targetId = keepId || selectedHospital?._id || list[0]._id;
        const found = list.find((h) => h._id === targetId) || list[0];
        setSelectedHospital(found);
      } catch (err) {
        setErrorMsg(
          err?.response?.data?.message ||
            err?.message ||
            "تعذر جلب قائمة المستشفيات من الـ Backend.",
        );
        setHospitals([]);
        setSelectedHospital(null);
      } finally {
        setLoadingList(false);
      }
    },
    [selectedHospital?._id],
  );

  useEffect(() => {
    (async () => {
      const currentRole = await loadCurrentRole();
      if (!currentRole || ADMIN_ROLES.includes(currentRole)) {
        await fetchHospitals();
      } else {
        setErrorMsg(
          `دور الحساب الحالي (${currentRole}) لا يملك صلاحية إدارة طلبات المستشفيات (يتطلب superAdmin أو platformAdmin).`,
        );
      }
    })();
  }, [loadCurrentRole]);

  const filteredHospitals = useMemo(() => {
    return hospitals.filter((item) => {
      const st = normalizeStatus(item.status);
      const matchesStatus = statusFilter === "ALL" || st === statusFilter;

      const q = searchTerm.trim().toLowerCase();
      if (!q) return matchesStatus;

      const matchesSearch =
        String(item.name || "")
          .toLowerCase()
          .includes(q) ||
        String(item.hospitalCode || "")
          .toLowerCase()
          .includes(q) ||
        String(item.city || "")
          .toLowerCase()
          .includes(q) ||
        String(item.country || "")
          .toLowerCase()
          .includes(q) ||
        String(item.email || "")
          .toLowerCase()
          .includes(q) ||
        String(item.manager?.name || "")
          .toLowerCase()
          .includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [hospitals, statusFilter, searchTerm]);

  const handleSelectHospital = (hospital) => {
    setSelectedHospital(hospital);
    setDocUrls({});
  };

  const handleApprove = async () => {
    if (!selectedHospital?._id || !isPlatformAdmin) return;
    setActionLoading(true);
    try {
      await approveHospitalById(selectedHospital._id);
      notify("تمت الموافقة على المستشفى بنجاح.", "success");
      await fetchHospitals(selectedHospital._id);
    } catch (err) {
      notify(
        err?.response?.data?.message || "فشل تنفيذ إجراء الموافقة.",
        "error",
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!selectedHospital?._id || !isPlatformAdmin) return;
    setActionLoading(true);
    try {
      await rejectHospitalById(selectedHospital._id);
      notify("تم رفض المستشفى بنجاح.", "success");
      await fetchHospitals(selectedHospital._id);
    } catch (err) {
      notify(err?.response?.data?.message || "فشل تنفيذ إجراء الرفض.", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleFetchManagerIdentity = async () => {
    if (!selectedHospital?._id || !isPlatformAdmin) return;
    const key = "managerIdentity";
    setDocLoadingKey(key);
    try {
      const res = await getHospitalManagerIdentityUrl(selectedHospital._id);
      const url = res?.data?.url || "";
      setDocUrls((prev) => ({ ...prev, [key]: url }));
      if (!url) {
        notify("لم يُرجع الـ Backend رابطاً للمستند.", "error");
      }
    } catch (err) {
      notify(
        err?.response?.data?.message || "تعذر جلب مستند هوية المدير.",
        "error",
      );
    } finally {
      setDocLoadingKey("");
    }
  };

  const handleFetchOwnershipDoc = async (index) => {
    if (!selectedHospital?._id || !isPlatformAdmin) return;
    const key = `ownership_${index}`;
    setDocLoadingKey(key);
    try {
      const res = await getHospitalOwnershipDocUrl(selectedHospital._id, index);
      const url = res?.data?.url || "";
      setDocUrls((prev) => ({ ...prev, [key]: url }));
      if (!url) {
        notify("لم يُرجع الـ Backend رابطاً لمستند الملكية.", "error");
      }
    } catch (err) {
      notify(
        err?.response?.data?.message || "تعذر جلب مستند الملكية.",
        "error",
      );
    } finally {
      setDocLoadingKey("");
    }
  };

  const ownershipDocs = Array.isArray(
    selectedHospital?.manager?.ownershipDocuments,
  )
    ? selectedHospital.manager.ownershipDocuments
    : [];

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="mb-1">Hospitals Management</h2>
          <small className="text-muted">
            إدارة المستشفيات، البحث والفلترة، حالة الموافقة، بيانات المدير
            والمستندات
          </small>
        </div>
        <div className="d-flex align-items-center gap-2">
          {role && <span className="badge bg-secondary">Role: {role}</span>}
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() => fetchHospitals(selectedHospital?._id)}
            disabled={loadingList}
          >
            {loadingList ? "جاري التحديث..." : "تحديث البيانات"}
          </button>
        </div>
      </div>

      {/* البحث والفلترة */}
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="ابحث بالاسم، الكود، المدينة، البريد، أو اسم المدير..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {STATUS_FILTERS.map((st) => (
              <option key={st} value={st}>
                {st === "ALL" ? "كل الحالات (All)" : formatStatusLabel(st)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {errorMsg && (
        <div className="alert alert-warning" role="alert">
          {errorMsg}
        </div>
      )}

      <div className="row g-4">
        {/* قائمة المستشفيات */}
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header fw-bold">
              قائمة المستشفيات ({filteredHospitals.length})
            </div>
            <div className="card-body p-0">
              {loadingList ? (
                <div className="p-4 text-center text-muted">
                  جاري التحميل...
                </div>
              ) : filteredHospitals.length === 0 ? (
                <div className="p-4 text-center text-muted">
                  لا توجد مستشفيات مطابقة للعرض حالياً.
                </div>
              ) : (
                <div className="list-group list-group-flush">
                  {filteredHospitals.map((item) => {
                    const active = selectedHospital?._id === item._id;
                    return (
                      <button
                        key={item._id}
                        type="button"
                        onClick={() => handleSelectHospital(item)}
                        className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${
                          active ? "active" : ""
                        }`}
                      >
                        <div className="text-start">
                          <div className="fw-semibold">{item.name}</div>
                          <small
                            className={active ? "text-light" : "text-muted"}
                          >
                            Code: {item.hospitalCode || "—"} |{" "}
                            {item.city || "—"}، {item.country || "—"}
                          </small>
                        </div>
                        <span className="badge bg-dark">
                          {formatStatusLabel(item.status)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* تفاصيل المستشفى والمدير والمستندات والإجراءات */}
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header fw-bold d-flex justify-content-between align-items-center">
              <span>تفاصيل المستشفى</span>
              {selectedHospital && (
                <span className="badge bg-primary">
                  {formatStatusLabel(selectedHospital.status)}
                </span>
              )}
            </div>
            <div className="card-body">
              {!selectedHospital ? (
                <div className="text-muted">اختر مستشفى لعرض التفاصيل.</div>
              ) : (
                <>
                  <h5 className="mb-1">{selectedHospital.name}</h5>
                  <div className="small text-muted mb-3">
                    الكود: {selectedHospital.hospitalCode || "—"} | البريد:{" "}
                    {selectedHospital.email || "—"} | الهاتف:{" "}
                    {selectedHospital.phone || "—"}
                  </div>
                  <div className="small mb-3">
                    <strong>العنوان:</strong> {selectedHospital.street || "—"}،{" "}
                    {selectedHospital.city || "—"}،{" "}
                    {selectedHospital.country || "—"}
                  </div>

                  {/* بيانات المدير */}
                  <div className="mb-3 p-3 bg-light rounded">
                    <h6 className="fw-bold mb-2">بيانات المدير</h6>
                    {!isPlatformAdmin && role ? (
                      <div className="text-muted small">
                        غير متاحة لصلاحية الحساب الحالية.
                      </div>
                    ) : (
                      <div className="small">
                        <div>
                          <strong>الاسم:</strong>{" "}
                          {selectedHospital.manager?.name || "—"}
                        </div>
                        <div>
                          <strong>البريد:</strong>{" "}
                          {selectedHospital.manager?.email || "—"}
                        </div>
                        <div>
                          <strong>الهاتف:</strong>{" "}
                          {selectedHospital.manager?.phone || "—"}
                        </div>
                        <div>
                          <strong>الرقم القومي:</strong>{" "}
                          {selectedHospital.manager?.nationalId || "—"}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* المستندات */}
                  <div className="mb-3 p-3 bg-light rounded">
                    <h6 className="fw-bold mb-2">المستندات</h6>
                    {!isPlatformAdmin && role ? (
                      <div className="text-muted small">
                        الوصول للمستندات متاح لـ superAdmin أو platformAdmin
                        فقط.
                      </div>
                    ) : (
                      <div className="d-flex flex-column gap-2 small">
                        {/* هوية المدير */}
                        <div className="d-flex justify-content-between align-items-center">
                          <span>
                            مستند هوية المدير:{" "}
                            {selectedHospital.manager?.identityDocument
                              ? "مرفق"
                              : "غير متوفر"}
                          </span>
                          {selectedHospital.manager?.identityDocument && (
                            <button
                              type="button"
                              className="btn btn-outline-secondary btn-sm"
                              onClick={handleFetchManagerIdentity}
                              disabled={docLoadingKey === "managerIdentity"}
                            >
                              {docLoadingKey === "managerIdentity"
                                ? "جاري الجلب..."
                                : "فتح الرابط"}
                            </button>
                          )}
                        </div>
                        {docUrls.managerIdentity && (
                          <div>
                            <a
                              href={docUrls.managerIdentity}
                              target="_blank"
                              rel="noreferrer"
                            >
                              عرض مستند هوية المدير
                            </a>
                          </div>
                        )}

                        {/* مستندات الملكية */}
                        <div className="fw-semibold mt-1">
                          مستندات الملكية ({ownershipDocs.length})
                        </div>
                        {ownershipDocs.length === 0 ? (
                          <div className="text-muted">
                            لا توجد مستندات ملكية مرفقة.
                          </div>
                        ) : (
                          ownershipDocs.map((ref, idx) => {
                            const key = `ownership_${idx}`;
                            return (
                              <div
                                key={`${ref}-${idx}`}
                                className="d-flex justify-content-between align-items-center border-top pt-2"
                              >
                                <span>مستند ملكية #{idx + 1}</span>
                                <button
                                  type="button"
                                  className="btn btn-outline-secondary btn-sm"
                                  onClick={() => handleFetchOwnershipDoc(idx)}
                                  disabled={docLoadingKey === key}
                                >
                                  {docLoadingKey === key
                                    ? "جاري الجلب..."
                                    : "فتح الرابط"}
                                </button>
                                {docUrls[key] && (
                                  <a
                                    href={docUrls[key]}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    عرض
                                  </a>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>

                  {/* إجراءات الموافقة والرفض */}
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={handleApprove}
                      disabled={actionLoading || !isPlatformAdmin}
                    >
                      {actionLoading ? "جاري التنفيذ..." : "Approve"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={handleReject}
                      disabled={actionLoading || !isPlatformAdmin}
                    >
                      {actionLoading ? "جاري التنفيذ..." : "Reject"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
