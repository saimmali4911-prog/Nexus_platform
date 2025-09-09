import React, { useRef, useState } from 'react';

export default function VideoCallPanel() {
  const localRef = useRef(null);
  const remoteRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [inCall, setInCall] = useState(false);
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [screenStream, setScreenStream] = useState(null);

  const startCall = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(s);
      setInCall(true);
      if (localRef.current) localRef.current.srcObject = s;
      if (remoteRef.current) remoteRef.current.srcObject = s; // mirror to remote for demo
    } catch (e) {
      alert('Camera / mic permission required.');
    }
  };

  const endCall = () => {
    stream?.getTracks().forEach(t => t.stop());
    screenStream?.getTracks().forEach(t => t.stop());
    setStream(null); setScreenStream(null); setInCall(false);
  };

  const toggleMute = () => {
    stream?.getAudioTracks().forEach(t => (t.enabled = !t.enabled));
    setMuted(m => !m);
  };
  const toggleVideo = () => {
    stream?.getVideoTracks().forEach(t => (t.enabled = !t.enabled));
    setVideoOff(v => !v);
  };
  const startScreenShare = async () => {
    try {
      const s = await navigator.mediaDevices.getDisplayMedia({ video: true });
      setScreenStream(s);
      if (remoteRef.current) remoteRef.current.srcObject = s;
    } catch (e) {
      alert('Screen share permission denied.');
    }
  };

  return (
    <div style={{ padding: 12 }}>
      <h3>Video Call (frontend demo)</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <video ref={localRef} autoPlay playsInline muted style={{ width: '100%', background: '#000', borderRadius: 8 }} />
        <video ref={remoteRef} autoPlay playsInline style={{ width: '100%', background: '#000', borderRadius: 8 }} />
      </div>
      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        {!inCall ? (
          <button onClick={startCall}>Start Call</button>
        ) : (
          <>
            <button onClick={endCall}>End Call</button>
            <button onClick={toggleMute}>{muted ? 'Unmute' : 'Mute'}</button>
            <button onClick={toggleVideo}>{videoOff ? 'Video On' : 'Video Off'}</button>
            <button onClick={startScreenShare}>Share Screen</button>
          </>
        )}
      </div>
    </div>
  );
}