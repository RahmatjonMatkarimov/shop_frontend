/**
 * Play an MP3 sound from the public folder
 */
const audioCache: Record<string, HTMLAudioElement> = {};

export const playScanSound = (audioName: string) => {
    try {
        if (!audioCache[audioName]) {
            audioCache[audioName] = new Audio('/sounds/' + audioName + '.mp3');
        }

        const audio = audioCache[audioName];
        audio.currentTime = 0;
        audio.play().catch(err => {
            console.warn(`Audio play failed for ${audioName}:`, err);
        });
    } catch (error) {
        console.warn('Failed to play sound:', error);
    }
};

