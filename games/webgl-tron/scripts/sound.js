var AudioCtx = window.AudioContext || window.webkitAudioContext;
var ctx = new AudioCtx();
var resumeAudio = function() {
    if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(function(){});
    }
};
window.addEventListener('pointerdown', resumeAudio, { passive: true });
window.addEventListener('keydown', resumeAudio, { passive: true });

var bufferLoader = new BufferLoader(
    ctx,
    [
     "./sounds/eng1.ogg",
     "./sounds/eng2.ogg",
     "./sounds/eng3.wav",
     "./sounds/eng4.ogg",
     "./sounds/eng5.wav",
     "./sounds/crash1.wav",
     "./sounds/rubberHit.mp3",
     "./sounds/wallCollapse.mp3",
     "./sounds/crash2.wav",
     "./sounds/crash3.wav",
     "./sounds/riser2.wav"
    ]
    );
bufferLoader.load();

var playSound = function(buffer, vol, pitch, loop, output) {
    if (!buffer) {
        return {
            stop: function() {},
            playbackRate: { value: pitch || 1 },
            gainNode: { gain: { value: vol || 0 } }
        };
    }
    var src = ctx.createBufferSource();
    src.gainNode = ctx.createGain();

    src.connect(src.gainNode);
    src.gainNode.connect(output);

    src.buffer = buffer;
    src.gainNode.gain.value = vol;
    src.playbackRate.value = pitch;
    src.loop = loop;
    
    try {
        src.start(ctx.currentTime);
    } catch (_) {}

    return src;
};