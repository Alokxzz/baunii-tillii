const avatar = document.getElementById("avatar");
const room = document.getElementById("room");
const hat = document.getElementById("hat");

let selectedAvatar = localStorage.getItem("selectedAvatar");
avatar.src = "assets/avatars/" + selectedAvatar;

// ROOM SYSTEM
let roomIndex = 1;
room.style.backgroundImage = `url('assets/images/room1.png')`;

// COINS
let coins = Number(localStorage.getItem("coins") || 0);

// =====================
// TAP REACTION SYSTEM
// =====================

avatar.addEventListener("click", () => {
    avatar.classList.add("hit");
    setTimeout(()=>avatar.classList.remove("hit"),400);

    earnCoin(1);
});

// =====================
// SPEAK SYSTEM
// =====================

let voiceMode = 1;

function speak(){

    const msg = new SpeechSynthesisUtterance("I am Baunii!");

    if(voiceMode === 1){
        msg.pitch = 1;
        msg.rate = 1;
    }
    if(voiceMode === 2){
        msg.pitch = 2;
        msg.rate = 1.3;
    }
    if(voiceMode === 3){
        msg.pitch = 0.6;
        msg.rate = 0.8;
    }

    speechSynthesis.speak(msg);

    earnCoin(2);
}

function changeVoice(){
    voiceMode++;
    if(voiceMode > 3) voiceMode = 1;
}

// =====================
// RECORD SYSTEM
// =====================

let recorder;
let chunks = [];
let stream;

async function startRecord(){

    try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });

        recorder = new MediaRecorder(stream);

        chunks = [];

        recorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                chunks.push(e.data);
            }
        };

        recorder.start();

        console.log("🎤 Recording started");

    } catch (err) {
        alert("Microphone access denied or not supported");
        console.error(err);
    }
}

function stopRecord(){

    if (!recorder) return;

    recorder.stop();

    recorder.onstop = () => {

        const blob = new Blob(chunks, { type: "audio/webm" });

        const url = URL.createObjectURL(blob);

        const audio = document.getElementById("audioPlayer");

        if (audio) {
            audio.src = url;
            audio.play();
        }

        window.recordedVoice = url;
    };

    if (stream) {
        stream.getTracks().forEach(t => t.stop());
    }
}

// =======================
// START RECORDING
// =======================
async function startVC(){

    streamGlobal =
    await navigator.mediaDevices.getUserMedia({audio:true});

    audioContext = new (window.AudioContext || window.webkitAudioContext)();

    source = audioContext.createMediaStreamSource(streamGlobal);

    const processor = audioContext.createScriptProcessor(4096,1,1);

    source.connect(processor);
    processor.connect(audioContext.destination);

    audioChunks = [];

    mediaRecorder = new MediaRecorder(streamGlobal);

    mediaRecorder.ondataavailable = e=>{
        audioChunks.push(e.data);
    };

    mediaRecorder.start();

    alert("🎤 Recording started with voice engine!");
}

// =======================
// STOP + APPLY EFFECT
// =======================
function stopVC(){

    mediaRecorder.stop();

    mediaRecorder.onstop = async () => {

        const blob = new Blob(audioChunks,{type:"audio/webm"});
        const arrayBuffer = await blob.arrayBuffer();

        const audioBuffer =
        await audioContext.decodeAudioData(arrayBuffer);

        const pitch = parseFloat(document.getElementById("pitch").value);
        const speed = parseFloat(document.getElementById("speed").value);

        const offlineCtx =
        new OfflineAudioContext(
            1,
            audioBuffer.length * speed,
            audioBuffer.sampleRate
        );

        const bufferSource =
        offlineCtx.createBufferSource();

        bufferSource.buffer = audioBuffer;

        // REAL EFFECTS
        bufferSource.playbackRate.value = speed;

        const gainNode = offlineCtx.createGain();
        gainNode.gain.value = 1;

        bufferSource.connect(gainNode);
        gainNode.connect(offlineCtx.destination);

        bufferSource.start();

        const renderedBuffer =
        await offlineCtx.startRendering();

        const wavBlob =
        bufferToWav(renderedBuffer);

        processedBlob = wavBlob;

        const url = URL.createObjectURL(wavBlob);

        document.getElementById("vcPlayer").src = url;

        window.finalVoiceURL = url;
    };
}

let audioCtx;
let micStream;
let micSource;
let pitchNode;
let delayNode;
let feedbackGain;
let liveDestination;

// =========================
// START REAL TIME VOICE
// =========================
async function startLiveVoice(){

    micStream = await navigator.mediaDevices.getUserMedia({audio:true});

    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    micSource = audioCtx.createMediaStreamSource(micStream);

    // Gain (volume)
    const gainNode = audioCtx.createGain();
    gainNode.gain.value = 1;

    // Echo effect
    delayNode = audioCtx.createDelay();
    delayNode.delayTime.value = parseFloat(document.getElementById("echo").value);

    feedbackGain = audioCtx.createGain();
    feedbackGain.gain.value = 0.3;

    delayNode.connect(feedbackGain);
    feedbackGain.connect(delayNode);

    // Pitch effect (simple playback rate simulation)
    pitchNode = audioCtx.createGain();

    const analyser = audioCtx.createAnalyser();

    micSource.connect(delayNode);
    micSource.connect(gainNode);

    delayNode.connect(gainNode);

    gainNode.connect(analyser);
    analyser.connect(audioCtx.destination);

    liveDestination = analyser;

    // update pitch in real-time
    updateLiveVoice();

    alert("🎙 Live Voice Started!");
}

// =========================
// UPDATE LIVE EFFECTS
// =========================
function updateLiveVoice(){

    if(!audioCtx) return;

    const pitch = parseFloat(document.getElementById("livePitch").value);
    const echo = parseFloat(document.getElementById("echo").value);

    feedbackGain.gain.value = echo;

    // fake pitch effect via playback trick
    audioCtx.playbackRate = pitch;

    requestAnimationFrame(updateLiveVoice);
}

// =========================
// STOP VOICE
// =========================
function stopLiveVoice(){

    if(micStream){
        micStream.getTracks().forEach(t=>t.stop());
    }

    if(audioCtx){
        audioCtx.close();
    }

    alert("Stopped");
}

// =======================
// DOWNLOAD FINAL VOICE
// =======================
function downloadVC(){

    if(!window.finalVoiceURL){
        alert("No voice recorded!");
        return;
    }

    const a = document.createElement("a");
    a.href = window.finalVoiceURL;
    a.download = "baunii-voice.wav";
    a.click();
}

// =======================
// CONVERT BUFFER TO WAV
// =======================
function bufferToWav(buffer){

    let numOfChan = buffer.numberOfChannels,
        length = buffer.length * numOfChan * 2 + 44,
        bufferArray = new ArrayBuffer(length),
        view = new DataView(bufferArray),
        channels = [],
        i,
        sample,
        offset = 0,
        pos = 0;

    function setUint16(data){
        view.setUint16(pos, data, true);
        pos += 2;
    }

    function setUint32(data){
        view.setUint32(pos, data, true);
        pos += 4;
    }

    setUint32(0x46464952);
    setUint32(length - 8);
    setUint32(0x45564157);

    setUint32(0x20746d66);
    setUint32(16);
    setUint16(1);
    setUint16(numOfChan);
    setUint32(buffer.sampleRate);
    setUint32(buffer.sampleRate * 2 * numOfChan);
    setUint16(numOfChan * 2);
    setUint16(16);

    setUint32(0x61746164);
    setUint32(length - pos - 4);

    for(i=0;i<numOfChan;i++){
        channels.push(buffer.getChannelData(i));
    }

    while(pos < length){
        for(i=0;i<numOfChan;i++){
            sample = Math.max(-1, Math.min(1, channels[i][offset]));
            sample = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
            view.setInt16(pos, sample, true);
            pos += 2;
        }
        offset++;
    }

    return new Blob([bufferArray], {type:"audio/wav"});
}

// =====================
// ROOM CHANGE
// =====================

function changeRoom(){
    roomIndex++;
    if(roomIndex>3) roomIndex=1;
    room.style.backgroundImage =
    `url('assets/images/room${roomIndex}.png')`;
}

// =====================
// HAT SYSTEM
// =====================

let hatState = 0;

function toggleHat(){
    hatState++;

    if(hatState===1){
        hat.src="assets/images/hat1.png";
        hat.classList.remove("hidden");
    }
    else if(hatState===2){
        hat.src="assets/images/hat2.png";
    }
    else{
        hatState=0;
        hat.classList.add("hidden");
    }
}

// =====================
// DRAG & DROP SYSTEM
// =====================

const items = document.querySelectorAll(".item");

items.forEach(item=>{
    item.addEventListener("dragstart",(e)=>{
        e.dataTransfer.setData("type",item.dataset.type);
    });
});

avatar.addEventListener("dragover",(e)=>{
    e.preventDefault();
});

avatar.addEventListener("drop",(e)=>{
    const type = e.dataTransfer.getData("type");

    triggerEffect(type);
});

// =====================
// EFFECT ENGINE
// =====================

function triggerEffect(type){

    if(type==="egg"){
        animateHit("🥚");
    }
    if(type==="bomb"){
        animateHit("💣");
    }
    if(type==="tomato"){
        animateHit("🍅");
    }
    if(type==="flower"){
        animateLove();
    }
}

// =====================
// ANIMATIONS
// =====================

function animateHit(emoji){

    avatar.classList.add("hit");

    const el = document.createElement("div");
    el.innerText = emoji;
    el.style.position="absolute";
    el.style.left="50%";
    el.style.top="40%";
    el.style.fontSize="40px";

    document.body.appendChild(el);

    setTimeout(()=>{
        el.remove();
        avatar.classList.remove("hit");
    },800);

    earnCoin(-1);
}

function animateLove(){
    const el = document.createElement("div");
    el.innerText = "💖";
    el.style.position="absolute";
    el.style.left="50%";
    el.style.top="40%";
    el.style.fontSize="40px";

    document.body.appendChild(el);

    setTimeout(()=>el.remove(),800);

    earnCoin(3);
}

// =====================
// COIN SYSTEM
// =====================

function earnCoin(val){
    coins += val;
    if(coins < 0) coins = 0;

    localStorage.setItem("coins",coins);
}

const face = document.getElementById("face");

// load selected face from character.html
let selectedFace =
localStorage.getItem("selectedAvatar");

if(selectedFace){
    face.src = "assets/avatars/" + selectedFace;
}

// INIT ROOM
room.style.backgroundImage =
`url('assets/images/room1.png')`;