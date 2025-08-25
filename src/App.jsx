import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { TypeAnimation } from "react-type-animation";

export default function App() {
    const containerRef = useRef(null);
    const noBtnRef = useRef(null);
    const audioRef = useRef(null);

    const [step, setStep] = useState(1);
    const [countdown, setCountdown] = useState(3);
    const [showCurtain, setShowCurtain] = useState(false);
    const [curtainOpen, setCurtainOpen] = useState(false);
    const [noPos, setNoPos] = useState({ top: 260, left: 520 });
    const [showParty, setShowParty] = useState(false);
    const [wh, setWh] = useState({ w: 0, h: 0 });

    // Resize listener buat confetti
    useEffect(() => {
        const setSize = () =>
            setWh({ w: window.innerWidth, h: window.innerHeight });
        setSize();
        window.addEventListener("resize", setSize);
        return () => window.removeEventListener("resize", setSize);
    }, []);

    // Random posisi tombol Tidak
    const randomizeNoPos = () => {
        const box = containerRef.current;
        const btn = noBtnRef.current;
        if (!box || !btn) return;

        const margin = 16;
        const maxTop = Math.max(0, box.clientHeight - btn.offsetHeight - margin);
        const maxLeft = Math.max(0, box.clientWidth - btn.offsetWidth - margin);
        const top = Math.floor(Math.random() * (maxTop - margin)) + margin;
        const left = Math.floor(Math.random() * (maxLeft - margin)) + margin;
        setNoPos({ top, left });
    };

    // Fungsi ketika klik YA
    const onYes = () => {
        setShowParty(true);
        if (audioRef.current) {
            audioRef.current.play().catch(() => {
                console.log("Autoplay blocked, waiting for interaction");
            });
        }
        setTimeout(() => setShowParty(false), 3500);
    };

    // Jalankan countdown
    useEffect(() => {
        if (step === 6 && countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1200);
            return () => clearTimeout(timer);
        }
        if (step === 6 && countdown === 0) {
            setShowCurtain(true);
            setTimeout(() => {
                setCurtainOpen(true);
                setStep(7);
            }, 2000); // durasi tirai buka
        }
    }, [step, countdown]);

    // Init posisi tombol Tidak saat masuk step 7
    useEffect(() => {
        if (step === 7) {
            randomizeNoPos();
        }
    }, [step]);

    // Init posisi tombol Tidak pertama kali render
    useEffect(() => {
        const t = setTimeout(randomizeNoPos, 150);
        return () => clearTimeout(t);
    }, []);

    // Text intro per step
    const texts = {
        1: "Hai bee, aku ada pertanyaan penting nih untuk kamu. Mau tau?",
        2: "Yakin nih kamu mau tau?",
        3: "Ciee mau tau banget ya?",
        4: "Ciee penasaran xixixi, okey deh lanjut next ya...",
        5: "Ciee masih nungguin ya... aku hitung sampai 3 ya...",
    };

    return ( <
        div ref = { containerRef }
        className = "relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-pink-100 via-rose-100 to-purple-200 flex items-center justify-center" >
        { /* Musik */ } <
        audio ref = { audioRef }
        src = "/NightChanges.mp3"
        loop / >

        { /* Step 1 - 5 */ } {
            step >= 1 && step <= 5 && ( <
                div className = "relative z-10 mx-4 w-[92vw] max-w-xl rounded-3xl bg-white/80 p-8 text-center shadow-xl backdrop-blur" >
                <
                h1 className = "text-xl md:text-2xl font-bold text-gray-800 leading-snug mb-6" > { texts[step] } <
                /h1> <
                button onClick = {
                    () => {
                        if (step === 5) {
                            if (audioRef.current) audioRef.current.play();
                            setStep(6);
                        } else {
                            setStep(step + 1);
                        }
                    }
                }
                className = "px-6 py-2 rounded-xl bg-rose-500 text-white font-semibold shadow hover:bg-rose-600 active:scale-[.98] transition" >
                Next➡️ <
                /button> <
                /div>
            )
        }

        { /* Step 6: Countdown gaya film */ } {
            step === 6 && countdown > 0 && ( <
                motion.div key = { countdown }
                initial = {
                    { scale: 0, opacity: 0 } }
                animate = {
                    { scale: 1.5, opacity: 1 } }
                exit = {
                    { opacity: 0 } }
                className = "fixed inset-0 flex items-center justify-center bg-black text-white text-8xl font-bold z-50" >
                { countdown } <
                /motion.div>
            )
        }

        { /* Tirai buka */ } <
        AnimatePresence > {
            showCurtain && !curtainOpen && ( <
                >
                <
                motion.div initial = {
                    { x: 0 } }
                animate = {
                    { x: "-100%" } }
                transition = {
                    { duration: 2 } }
                className = "fixed top-0 left-0 w-1/2 h-full bg-rose-700 z-50" /
                >
                <
                motion.div initial = {
                    { x: 0 } }
                animate = {
                    { x: "100%" } }
                transition = {
                    { duration: 2 } }
                className = "fixed top-0 right-0 w-1/2 h-full bg-rose-700 z-50" /
                >
                <
                />
            )
        } <
        /AnimatePresence>

        { /* Step 7: Konten utama */ } {
            step === 7 && ( <
                > { /* Confetti */ } {
                    showParty && ( <
                        >
                        <
                        Confetti width = { wh.w }
                        height = { wh.h }
                        numberOfPieces = { 300 }
                        recycle = { false }
                        /> <
                        motion.div initial = {
                            { scale: 0.6, opacity: 0 } }
                        animate = {
                            { scale: 1, opacity: 1 } }
                        exit = {
                            { scale: 0.6, opacity: 0 } }
                        className = "fixed inset-0 z-40 flex items-center justify-center backdrop-blur-sm" >
                        <
                        div className = "rounded-2xl bg-white shadow-2xl px-8 py-6 text-center" >
                        <
                        div className = "text-6xl mb-2" > 🎉 < /div> <
                        h3 className = "text-2xl font-bold text-gray-800" >
                        Yay!Kamu pilih YA!
                        <
                        /h3> <
                        p className = "text-gray-600 mt-1" >
                        Mulai sekarang kamu resmi jadi alasan aku bahagia selamanya💖 <
                        /p> <
                        /div> <
                        /motion.div> <
                        />
                    )
                }

                { /* Karakter lucu */ } <
                motion.div className = "absolute top-10 left-8 text-5xl select-none"
                animate = {
                    { y: [0, -8, 0] } }
                transition = {
                    { repeat: Infinity, duration: 3 } } >
                🐣
                <
                /motion.div> <
                motion.div className = "absolute bottom-12 right-10 text-5xl select-none"
                animate = {
                    { y: [0, 10, 0] } }
                transition = {
                    { repeat: Infinity, duration: 2.5 } } >
                🐼
                <
                /motion.div> <
                motion.div className = "absolute top-24 right-1/3 text-5xl select-none"
                animate = {
                    { rotate: [0, 8, -8, 0] } }
                transition = {
                    { repeat: Infinity, duration: 4 } } >
                🦊
                <
                /motion.div>

                { /* Card utama */ } <
                div className = "relative z-10 mx-4 w-[92vw] max-w-xl rounded-3xl bg-white/80 p-8 text-center shadow-xl backdrop-blur" >
                <
                h1 className = "text-3xl md:text-4xl font-bold text-gray-800 leading-snug mb-4" >
                Aku ada pertanyaan penting buat kamu...🥰 <
                /h1>

                <
                TypeAnimation sequence = {
                    [
                        "Katanya bintang paling indah itu ada di langit ✨",
                        1500,
                        "Tapi bagiku bintang paling indah itu ada di depan mataku sekarang 💖",
                        2000,
                        "Kamu tau nggak? Senyummu itu lebih manis daripada cokelat 🍫",
                        2000,
                        "Jadi... mau nggak kamu jadi alasan aku tersenyum tiap hari? 🌹",
                        2500,
                        "Mau jadi teman hidup aku selamanya? 💕",
                        3000,
                    ]
                }
                speed = { 60 }
                wrapper = "div"
                repeat = { 0 }
                className = "text-lg text-gray-700 min-h-[140px]" /
                >

                <
                div className = "mt-8 flex items-center justify-center gap-4" >
                <
                button onClick = { onYes }
                className = "px-7 py-3 rounded-2xl bg-emerald-500 text-white font-semibold shadow hover:bg-emerald-600 active:scale-[.98] transition" >
                Ya, aku mau💖 <
                /button> <
                /div> <
                /div>

                { /* Tombol Tidak (slippery) */ } <
                motion.button ref = { noBtnRef }
                className = "absolute z-20 px-6 py-3 rounded-2xl bg-rose-500 text-white font-semibold shadow-lg"
                style = {
                    { top: noPos.top, left: noPos.left } }
                animate = {
                    { top: noPos.top, left: noPos.left } }
                transition = {
                    { type: "spring", stiffness: 280, damping: 22 } }
                onMouseEnter = { randomizeNoPos }
                onMouseDown = {
                    (e) => {
                        e.preventDefault();
                        randomizeNoPos();
                    }
                }
                onClick = {
                    (e) => {
                        e.preventDefault();
                        randomizeNoPos();
                    }
                }
                onTouchStart = {
                    (e) => {
                        e.preventDefault();
                        randomizeNoPos();
                    }
                }
                onFocus = { randomizeNoPos } >
                Tidak❌ <
                /motion.button> <
                />
            )
        } <
        /div>
    );
}