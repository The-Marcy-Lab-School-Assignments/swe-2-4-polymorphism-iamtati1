# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Examine this code:

```js
class Shape {
  constructor(type) {
    this.type = type;
  }
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('circle');
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super('square');
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}

const shapes = [new Circle(5), new Square(4), new Circle(3)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
```

Explain how this code demonstrates **polymorphism**. Why can we call `getArea()` on each shape without checking what type of shape it is?

## Response 1


The area behaved differently because the methods all share the characteristics of shape. They all extend `Class`, meaning that that `getArea()` represents finding the area of all the different shapes on the array. We can call with the same keyword `getArea()` with whatever ***specific method*** you want to implement. `const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);`. That's what polymorphism is: Since we are able to get the area of all the shapes, it makes the code more functional. It calls a method based on the **general type** and the **specific types**: `circle`, `square` and then runs thier functions code that could or could not have the same code.



---

## Prompt 2

Look at this code:

```js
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
    return `♪ Playing "${this.title}" by ${this.artist}`;
  }
}

class Podcast {
  constructor(title, host) {
    this.title = title;
    this.host = host;
  }
  playPodcast() {
    return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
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
```

This code works, but it has some problems. Answer the following:

1. Rewrite the `Song` and `Podcast` classes to use inheritance and polymorphism. What changes would you make?
2. After your changes, rewrite the `playlist.forEach()` loop. How does polymorphism simplify this code?
3. Explain what would happen if you wanted to add a new `Video` class. Compare how much work it would take with the original code versus your improved version.

## Response 2
```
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
```
### Question 1 Response

I would create a way for `Song` and `Podcast` to **inherit** the properties of the `play()` method so that it extends the `Media` class. Both classes now reuse the `title` property and the `play()` method structure. This code demonstrates ***polymorphism*** by overriding the `play()` method in each subclass so they return their own specific messages. 

This makes the code more functional because we no longer need `playSong()` and `playPodcast`. It allows `playlist` loop to call `item.play()` on every item, no matter what type it is. 


### Question 2 Response

```
playlist.forEach(item => {
  if (item instanceof Song) {
    console.log(item.playSong());
  } else if (item instanceof Podcast) {
    console.log(item.playPodcast());
  } else {
    console.log(item.play());
  }
});

```

After converting `Song` and `Podcast` to subclasses of `Media` and overriding the `play()` method, the loop becomes:

```
playlist.forEach(item => {
  console.log(item.play());
});
```
I used ***polymorphism*** because it allows me to have every object in my code (Song, Podcast, Media) respond to the same method named `play()`, but each one can have their own behavior. At first it wouldv'e needed these particular method names `playSong()` and `playPodcast()` and  Each subclass can now override `play()` with it's own version.
This makes this piece of loop code more functional and easier to execute because we don't have to check every function, it somewhat does it for us. 

### Question 3 Response

Explain what would happen if you wanted to add a new Video class. Compare how much work it would take with the original code versus your improved version.

If I were to add a new `Video` class, I would have to create a class named `Video` and extend the base class: for example `Media` and then define its own `play()` method. Because the loop only calls `item.play()` on every item, the `Video` class will automatically work with the playlist. 

We would just need to:
- create the `Video` class
- override `play()` with a custom message
This is faster than and more functional than the original code.

If I used my ***original*** code, I would have to: 

- Create the new `Video` class.

- Update the loop to add a new `else if (item instanceof Video)` case.

- Possibly write a new method like `playVideo()`.

- Make sure the loop knows exactly how to call the right method for `Video`.

This code is longer and takes a lot longer since it has to search for it.