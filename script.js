// Function to switch screens with a transition
function transitionScreen(fromScreenId, toScreenId) {
    document.getElementById(fromScreenId).classList.add('hidden');
    document.getElementById(toScreenId).classList.remove('hidden');
}

// Initial screen transition
function nextScreen() {
    transitionScreen('screen1', 'screen2');
}

// User greeting and message display
function greetUser() {
    const name = document.getElementById('name-input').value;
    if (name) {
        document.getElementById('greeting').textContent = `Happy Birthday, ${name}! 🎉🎂`;
        transitionScreen('screen2', 'screen3');
        showMessages();
    }
}

// Show messages sequentially
function showMessages() {
    const messageContainer = document.getElementById('message-container');
    const messages = [
        "✨🎂 Happy Birthday Harshita! 🎂✨",
        "Shayad bhagwan ne hi chaha tha ki hum dono best friends banein ❤️. Isiliye 12th mein maine computer tuition change kiya, aur uske baad ek stranger se dost, aur dost se best friend banne ka yeh safar shuru hua 🚀. Bohot hi khatarnak aur unforgettable journey rahi yeh 😍✨.",
        "Thank you for always motivating me 💪 and most importantly, thank you for always being there in every situation 🤝. Tumhari wajah se mujhe hamesha lagta hai ki meh kabhi akela nahi hu 🫶.",
        "Mujhe pata hai ki meh zyada expressive nahi hu 😅 aur kabhi-kabhi tumhe kam time deta hu ⏳, but always remember 💌— I truly want to be your best friend for life 👫💖.Thank you for everything 🙏Once again… 🥳🎉 Happy Birthday, Harshita! 🎉🥳"
        
    ];

    let i = 0;
    const interval = setInterval(() => {
        if (i < messages.length) {
            const p = document.createElement('p');
            p.textContent = messages[i];

            // Add the highlight class to the third message
            if (i === 2) { 
                p.classList.add('highlight');
            }

            messageContainer.appendChild(p);
            i++;
        } else {
            clearInterval(interval);
            
            // Pop the "Surprise" button after all messages are displayed
            setTimeout(() => {
                document.querySelector('#screen3 .next-btn').style.display = 'block';
            }, 1000); // 1-second delay after the last message
        }
    }, 2000); // Display a new message every 2 seconds
}

// Show the photo carousel screen and play music
function showCarousel() {
    transitionScreen('screen3', 'screen4');
    createPhotoCarousel();
    document.getElementById('background-music').play();
}

// Function to dynamically create and animate the 3D photo carousel
function createPhotoCarousel() {
    const carousel = document.getElementById('photo-carousel');
    const photos = [
        'IMG-20250926-WA0001.jpg',
        'IMG-20250926-WA0024.jpg',
        'IMG-20250926-WA0019.jpg',
        'IMG-20250926-WA0023.jpg',
        'IMG-20250926-WA0025.jpg'
        // Add all your photo paths here
    ];
    const angle = 360 / photos.length;

    photos.forEach((photo, index) => {
        const img = document.createElement('img');
        img.src = photo;
        img.classList.add('carousel-photo');
        const rotateY = `rotateY(${index * angle}deg) translateZ(300px)`;
        img.style.transform = rotateY;
        carousel.appendChild(img);
    });
}