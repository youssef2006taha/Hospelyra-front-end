import { useEffect } from 'react';
<<<<<<< HEAD
import { useDispatch, useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import { closeSidebar, setSidebarMode } from '../../features/app/layout/layoutSlice.js';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';
=======
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'
import { Outlet } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { setSidebarMode, closeSidebar } from '../../features/app/layout/layoutSlice.js';
>>>>>>> a7208523c7ddf738093646fcfa035fb56c135a6a

function AppLayout({ data }) {
  const dispatch = useDispatch();
  const { sidebarMode, hideSidebar } = useSelector((state) => state.layout);
<<<<<<< HEAD
  const dir = useSelector((state) => state.lang.dir);
=======
>>>>>>> a7208523c7ddf738093646fcfa035fb56c135a6a

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
<<<<<<< HEAD
        dispatch(setSidebarMode('hidden'));
        dispatch(closeSidebar());
      } else if (width < 1024) {
        dispatch(setSidebarMode('mini'));
      } else {
        dispatch(setSidebarMode('full'));
=======
        dispatch(setSidebarMode("hidden"));
        dispatch(closeSidebar());
      } else if (width < 1024) {
        dispatch(setSidebarMode("mini"));
      } else {
        dispatch(setSidebarMode("full"));
>>>>>>> a7208523c7ddf738093646fcfa035fb56c135a6a
      }
    };

    handleResize();
<<<<<<< HEAD
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
=======

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
>>>>>>> a7208523c7ddf738093646fcfa035fb56c135a6a
    };
  }, [dispatch]);

  return (
<<<<<<< HEAD
    <div className="flex min-h-screen bg-bg-main text-text-primary">
      {sidebarMode === 'hidden' && !hideSidebar && (
        <div
          onClick={() => dispatch(closeSidebar())}
          className="fixed inset-0 z-20 bg-primary/10 backdrop-blur-sm transition-all duration-300"
        />
      )}

      <Sidebar data={data} />

      <div className="relative min-w-0 flex-1">
        <Navbar data={data} />
        <main className="min-w-0 p-4 md:p-7 lg:p-9" dir={dir}>
=======
    <div className="flex min-h-screen">
      {sidebarMode === "hidden" && !hideSidebar && (
          <div
            onClick={() => dispatch(closeSidebar())}
            className="fixed inset-0 z-20 bg-primary/10 backdrop-blur-sm transition-all duration-300"
          />
      )}
      <Sidebar data={data} />
      <div className="relative min-w-0 flex-1">
        <Navbar data={data} />
        <main className="min-w-0 p-4 md:p-7 lg:p-9 ">
>>>>>>> a7208523c7ddf738093646fcfa035fb56c135a6a
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
