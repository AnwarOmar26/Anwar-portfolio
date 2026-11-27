"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, X } from "lucide-react";

const base = "/game/heir-of-nothing";
export default function TeaserPlayer() {
  const [open, setOpen] = useState(false);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const modal = dialog.current;
    const activeVideo = video.current;
    const previousOverflow = document.body.style.overflow;
    modal?.showModal();
    // This effect runs only after the visitor selects Watch teaser.
    void activeVideo?.play().catch(() => {});
    document.body.style.overflow = "hidden";
    return () => {
      activeVideo?.pause();
      modal?.close();
      document.body.style.overflow = previousOverflow;
      opener.current?.focus({ preventScroll: true });
    };
  }, [open]);
  return <div className="teaser-player">
    <button ref={opener} type="button" className="teaser-launch" onClick={() => { setEnded(false); setFailed(false); setOpen(true); }} aria-haspopup="dialog">
      <img src={`${base}/teaser-poster.webp`} width="640" height="360" loading="lazy" alt="A bronze crown on cracked stone beside a fire, from the official Heir of Nothing teaser" />
      <span className="teaser-play-icon"><Play size={22} fill="currentColor" aria-hidden="true" /></span>
      <span className="teaser-launch-label">Watch teaser <span>0:08 · Sound on playback</span></span>
    </button>
    <dialog ref={dialog} className="teaser-dialog" aria-labelledby="teaser-modal-title" onCancel={() => setOpen(false)} onClose={() => setOpen(false)} onClick={event => { if (event.target === dialog.current) setOpen(false); }}>
      {open && <div className="teaser-modal-body">
        <div className="teaser-modal-bar"><h2 id="teaser-modal-title">Heir of Nothing — Official teaser</h2><button type="button" className="teaser-close" autoFocus onClick={() => setOpen(false)} aria-label="Close teaser"><X size={24} /></button></div>
        <video ref={video} className="teaser-video" controls playsInline preload="metadata" poster={`${base}/teaser-poster.webp`} onEnded={() => setEnded(true)} onError={() => setFailed(true)}>
          <source src={`${base}/official-teaser.mp4`} type="video/mp4" />
          Your browser does not support this video. <a href={`${base}/official-teaser.mp4`}>Open the official teaser</a>.
        </video>
        <div className="teaser-modal-bottom"><p>{failed ? "Playback could not start. Open the video directly below." : "Visual description: an abandoned crown lies beside fire before the game title appears."}</p>{ended && <button type="button" className="teaser-replay" onClick={() => { if (video.current) { video.current.currentTime = 0; void video.current.play().catch(() => {}); setEnded(false); } }}><RotateCcw size={17} />Replay teaser</button>}<a href={`${base}/official-teaser.mp4`}>Open video file</a></div>
      </div>}
    </dialog>
    <noscript><a href={`${base}/official-teaser.mp4`}>Watch the official teaser (MP4)</a></noscript>
  </div>;
}