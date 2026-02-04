import './App.css'

function App() {
  const photos = [
    { id: 1, src: 'https://via.placeholder.com/300x200?text=Photo+1', alt: 'Photo 1' },
    { id: 2, src: 'https://via.placeholder.com/300x200?text=Photo+2', alt: 'Photo 2' },
    { id: 3, src: 'https://via.placeholder.com/300x200?text=Photo+3', alt: 'Photo 3' },
    { id: 4, src: 'https://via.placeholder.com/300x200?text=Photo+4', alt: 'Photo 4' },
    // Add more as needed
  ];

  const videos = [
    { id: 1, src: 'https://www.w3schools.com/html/mov_bbb.mp4', title: 'Sample Video 1' },
    { id: 2, src: 'https://www.w3schools.com/html/movie.mp4', title: 'Sample Video 2' },
    // Add more as needed
  ];

  return (
    <div className="app">
      <header>
        <h1>My Portfolio</h1>
        <p>Showcasing my photos and videos</p>
      </header>
      <main>
        <section>
          <h2>Photos</h2>
          <div className="gallery">
            {photos.map(photo => (
              <img key={photo.id} src={photo.src} alt={photo.alt} />
            ))}
          </div>
        </section>
        <section>
          <h2>Videos</h2>
          <div className="gallery">
            {videos.map(video => (
              <video key={video.id} controls>
                <source src={video.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <p>Check out my work on <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">GitHub</a></p>
      </footer>
    </div>
  )
}

export default App
