import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Playground from './routes/playground';
import Main from './routes/main';

function MainRouter() {
  return (
    <Routes>
      <Route path="/playgroundd" element={<Playground />} />
      <Route path="*" element={<Main />} />
    </Routes>
  );
}

export default MainRouter;
