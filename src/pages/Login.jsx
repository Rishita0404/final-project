import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login(){
  const nav = useNavigate();
  function submit(e){ e.preventDefault(); nav('/dashboard'); }
  return (
    <div style={{display:'grid',placeItems:'center',height:'100vh',background:'linear-gradient(135deg,#e9efff,#f7f9ff)'}}>
      <div className="card" style={{width:460}}>
        <div style={{display:'grid',placeItems:'center',gap:8,marginBottom:14}}>
          <div style={{width:64,height:64,borderRadius:16,display:'grid',placeItems:'center',
          background:'linear-gradient(135deg,#6a11cb,#2575fc)',color:'#fff',fontSize:30}}>🏢</div>
          <h2 style={{margin:'8px 0 0'}}>SmartCityHub</h2>
          <div style={{color:'var(--muted)'}}>Your Digital City Services</div>
        </div>
        <form onSubmit={submit}>
          <div style={{marginBottom:10}}>
            <label>Email</label>
            <input className="input" placeholder="Enter your email" />
          </div>
          <div style={{marginBottom:16}}>
            <label>Password</label>
            <input className="input" type="password" placeholder="Enter your password" />
          </div>
          <button className="button" style={{width:'100%'}}>Sign In</button>
        </form>
        <div style={{marginTop:14,textAlign:'center'}}>
          Don't have an account? <Link to="/register" className="link">Register here</Link>
        </div>
        <div style={{marginTop:10,textAlign:'center'}}>
          <Link className="link" to="/dashboard">← Back to Home Screen</Link>
        </div>
      </div>
    </div>
  )
}