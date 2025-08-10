import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Header from './component/Header';
import Login from './component/Auth/Login';
import Signup from './component/Auth/Signup';
import Profile from './pages/Profile';
import Home from './pages/Home';
import Chat from './component/Chat/Chat';
import ChatList from './component/Chat/ChatList';


function App() {
  return (
    <Router>
      <Header />
      <Container>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/chats" element={<ChatList />} />
          <Route path="/chat/:chatId" element={<Chat/>} />
         
        </Routes>
      </Container>
    </Router>
  );
}

export default App;