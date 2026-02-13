exports.handler = async function(event, context) {
  // Lista completă cu URL-urile pozelor publice pe Netlify
  const images = [
    "https://my-random-wallpaper.netlify.app/images/1.jpg",
    "https://my-random-wallpaper.netlify.app/images/2.jpg",
    "https://my-random-wallpaper.netlify.app/images/3.jpg",
    "https://my-random-wallpaper.netlify.app/images/4.jpg",
    "https://my-random-wallpaper.netlify.app/images/5.jpg"
    // adaugă toate imaginile tale aici
  ];

  // Alege random
  const randomImage = images[Math.floor(Math.random() * images.length)];

  return {
    statusCode: 200,
    body: JSON.stringify({ url: randomImage })
  };
};

