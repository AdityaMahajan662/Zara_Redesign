import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Mainpage from './pages/Mainpage';
import Footer from './components/layout/Footer';
import SignIn from './pages/SignIn';
import CursorFollower from './components/ui/CursorFollower';
import SearchOverlay from './components/ui/SearchOverlay';

const App = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = () => setSearchOpen(true);
  const closeSearch = () => setSearchOpen(false);

  return (
    <div className="bg-[#f4f3ef] text-[#0a0a0a]">
      <CursorFollower />
      <Navbar onSearchClick={openSearch} />
      <SearchOverlay open={searchOpen} onClose={closeSearch} />
      <Mainpage />
      <SignIn />
      <Footer />
    </div>
  );
};

export default App;