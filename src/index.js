class Media {
    constructor(title) {
        this.title = title;
    }
    play() {
        return `Playing media: ${this.title}`;
    }
}

class Song {
    constructor(title, artist) {
        this.title = title;
        this.artist = artist;
    }
    playSong() {
        return `Playing "${this.title}" by ${this.artist}`;
    }
}

class Podcast {
    constructor(title, host) {
        this.title = title;
        this.host = host;
    }
    playPodcast() {
        return `Playing podcast "${this.title}" hosted by ${this.host}`;
    }
}

const playlist = [
    new Song("Thriller", "Michael Jackson"),
    new Podcast("Tati's Coding Podcast", "Tati Barmer"),
    new Media("voice-memo.mp3")
];

playlist.forEach(item => {
    if (item instanceof Song) {
        console.log(item.playSong());
    } else if (item instanceof Podcast) {
        console.log(item.playPodcast());
    } else {
        console.log(item.play());
    }
});
//should this forloop integrate title somehow??? since this is the variable that we want to expand to the other class and be able to overide // we don't need the item.play any longer because we integrated it as a subclass of song and podcast methods that we used polymorphism and inheritance.