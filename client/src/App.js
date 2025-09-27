import './App.css';
import { Route, Routes } from "react-router-dom";
import Header from './componets/Header';
import React, { useEffect } from 'react';
import Login from './componets/Login';
import Blogs from './componets/Blogs';
import UserBlogs from './componets/UserBlogs'
import AddBlogs from './componets/AddBlogs'
import BlogDetail from './componets/BlogDetail'
import { useDispatch, useSelector } from 'react-redux';
import { authActions } from './store';
import { lightTheme, darkTheme } from './utils/theme';

function App() {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDarkmode);
  const theme = isDark ? darkTheme : lightTheme;

  useEffect(()=>{
    const userId = localStorage.getItem("userId");
    if(userId){
      dispatch(authActions.login());
    }
  },[dispatch]);
  
  return (
    <div style={{
      minHeight: '100vh',
      background: theme.gradient,
      color: theme.text,
      transition: 'all 0.3s ease',
    }}>
      <header>
        <Header/>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Blogs/>}></Route>
          <Route path="/login" element={<Login/>}></Route>
          <Route path="/blogs" element={<Blogs/>}></Route>
          <Route path="/myBlogs" element={<UserBlogs/>}></Route>
          <Route path="/myBlogs/:id" element={<BlogDetail/>}></Route>
          <Route path="/blogs/add" element={<AddBlogs />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
