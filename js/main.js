document.addEventListener('DOMContentLoaded', () => {
            // Create elements
            const follower = document.createElement('div');
            follower.className = 'mouse-follower';
            document.body.appendChild(follower);

            const light = document.createElement('div');
            light.className = 'cursor-light';
            document.body.appendChild(light);

            const particles = [];
            const maxParticles = 15;

            // Mouse move handler
            document.addEventListener('mousemove', (e) => {
                // Update follower position
                follower.style.left = e.clientX - 10 + 'px';
                follower.style.top = e.clientY - 10 + 'px';
                follower.style.transform = 'scale(1)';

                // Update light position
                light.style.left = e.clientX - 40 + 'px';
                light.style.top = e.clientY - 40 + 'px';

                // Create new particle
                if (particles.length < maxParticles) {
                    const particle = document.createElement('div');
                    particle.className = 'mouse-particle';
                    particle.style.left = e.clientX - 2 + 'px';
                    particle.style.top = e.clientY - 2 + 'px';
                    document.body.appendChild(particle);

                    // Random movement
                    const angle = Math.random() * Math.PI * 2;
                    const velocity = Math.random() * 3 + 2;
                    const dx = Math.cos(angle) * velocity;
                    const dy = Math.sin(angle) * velocity;

                    // Animate particle
                    setTimeout(() => {
                        particle.style.transform = `translate(${dx * 20}px, ${dy * 20}px) scale(0)`;
                        particle.style.opacity = '0';
                    }, 50);

                    // Remove particle after animation
                    setTimeout(() => {
                        particle.remove();
                    }, 1000);

                    particles.push(particle);

                    // Remove from tracking array after animation
                    setTimeout(() => {
                        const index = particles.indexOf(particle);
                        if (index > -1) {
                            particles.splice(index, 1);
                        }
                    }, 1000);
                }
            });

            // Mouse enter/leave effects
            document.addEventListener('mouseleave', () => {
                follower.style.transform = 'scale(0)';
            });

            document.addEventListener('mouseenter', () => {
                follower.style.transform = 'scale(1)';
            });

            // Hover effects on interactive elements
            const interactiveElements = document.querySelectorAll('button, .photo-card, .balloon, a');
            interactiveElements.forEach(element => {
                element.addEventListener('mouseenter', () => {
                    follower.style.transform = 'scale(1.5)';
                    follower.style.background = 'rgba(255, 182, 193, 0.6)';
                    light.style.transform = 'scale(1.5)';
                });

                element.addEventListener('mouseleave', () => {
                    follower.style.transform = 'scale(1)';
                    follower.style.background = 'rgba(255, 182, 193, 0.4)';
                    light.style.transform = 'scale(1)';
                });
            });

            // Click effect
            document.addEventListener('mousedown', () => {
                follower.style.transform = 'scale(0.8)';
            });

            document.addEventListener('mouseup', () => {
                follower.style.transform = 'scale(1)';
            });
        });

        // Khởi tạo hiệu ứng lật bài cho gallery
        function initializeCardFlipEffect() {
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            galleryItems.forEach((item, index) => {
                // Tạo mặt sau của "lá bài" (card back)
                const cardBack = document.createElement('div');
                cardBack.className = 'card-back';
                cardBack.innerHTML = '🎁'; // Emoji quà tặng làm mặt sau
                item.appendChild(cardBack);

                // Thiết lập style ban đầu
                item.style.transform = 'rotateY(180deg)';
                item.style.transformStyle = 'preserve-3d';
                item.style.transition = 'transform 0.8s cubic-bezier(0.645, 0.045, 0.355, 1.000)';
                
                // Ẩn mặt trước ban đầu
                const image = item.querySelector('img');
                const caption = item.querySelector('.image-caption');
                if (image) {
                    image.style.transform = 'rotateY(180deg)';
                    image.style.backfaceVisibility = 'hidden';
                }
                if (caption) {
                    caption.style.transform = 'rotateY(180deg)';
                    caption.style.backfaceVisibility = 'hidden';
                }

                // Thiết lập cardBack
                cardBack.style.position = 'absolute';
                cardBack.style.top = '0';
                cardBack.style.left = '0';
                cardBack.style.width = '100%';
                cardBack.style.height = '100%';
                cardBack.style.backfaceVisibility = 'hidden';
                cardBack.style.display = 'flex';
                cardBack.style.alignItems = 'center';
                cardBack.style.justifyContent = 'center';
                cardBack.style.fontSize = '3em';
                cardBack.style.background = 'linear-gradient(135deg, #ff6b81, #ff4757)';
                cardBack.style.borderRadius = '10px';
                cardBack.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';

                // Thêm hiệu ứng hover
                let isFlipped = false;
                
                item.addEventListener('mouseenter', () => {
                    if (!isFlipped) {
                        item.style.transform = 'rotateY(0)';
                        // Thêm âm thanh lật bài
                        const flipSound = new Audio('flip-sound.mp3'); // Thêm file âm thanh nếu có
                        flipSound.volume = 0.3;
                        flipSound.play().catch(() => {});
                        
                        setTimeout(() => {
                            isFlipped = true;
                        }, 800); // Đợi animation hoàn thành
                    }
                });

                // Thêm hiệu ứng shine khi lật
                const addShineEffect = () => {
                    const shine = document.createElement('div');
                    shine.className = 'card-shine';
                    shine.style.position = 'absolute';
                    shine.style.top = '0';
                    shine.style.left = '-100%';
                    shine.style.width = '50%';
                    shine.style.height = '100%';
                    shine.style.background = 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)';
                    shine.style.animation = 'shine 1s ease-out';
                    item.appendChild(shine);
                    
                    setTimeout(() => shine.remove(), 1000);
                };

                // Thêm animation shine khi lật
                item.addEventListener('transitionstart', () => {
                    if (!isFlipped) {
                        addShineEffect();
                    }
                });
            });
        }

        // Tạo hiệu ứng particle cho gallery
        function createGalleryParticles(x, y) {
            const colors = ['#ff6b81', '#ff4757', '#ffd3d9'];
            for (let i = 0; i < 8; i++) {
                const particle = document.createElement('div');
                particle.className = 'gallery-particle';
                particle.style.position = 'fixed';
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.width = '8px';
                particle.style.height = '8px';
                particle.style.borderRadius = '50%';
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                particle.style.pointerEvents = 'none';
                document.body.appendChild(particle);

                const angle = (Math.PI * 2 * i) / 8;
                const velocity = 2 + Math.random() * 2;
                const dx = Math.cos(angle) * velocity;
                const dy = Math.sin(angle) * velocity;

                particle.animate([
                    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                    { transform: `translate(${dx * 40}px, ${dy * 40}px) scale(0)`, opacity: 0 }
                ], {
                    duration: 1000,
                    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
                });

                setTimeout(() => particle.remove(), 1000);
            }
        }

        // Khởi tạo khi trang load
        document.addEventListener('DOMContentLoaded', () => {
            initializeCardFlipEffect();
        });

        // Create floating particles
        // Xử lý nút quay lại
        function handleBackButton() {
            // Tạo nút quay lại
            const backButton = document.createElement('button');
            backButton.className = 'back-button';
            backButton.innerHTML = `
                <svg viewBox="0 0 24 24" width="24" height="24">
                    <path d="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z" fill="currentColor"/>
                </svg>
                Quay lại
            `;
            
            // Thêm style cho nút
            const style = document.createElement('style');
            style.textContent = `
                .back-button {
                    position: fixed;
                    top: 20px;
                    left: 20px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 20px;
                    background: rgba(255, 255, 255, 0.2);
                    border: 2px solid rgba(255, 255, 255, 0.5);
                    border-radius: 25px;
                    color: white;
                    font-size: 16px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    z-index: 1000;
                    backdrop-filter: blur(5px);
                    -webkit-backdrop-filter: blur(5px);
                }

                .back-button:hover {
                    background: rgba(255, 255, 255, 0.3);
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                }

                .back-button:active {
                    transform: translateY(0);
                }

                .back-button svg {
                    transition: transform 0.3s ease;
                }

                .back-button:hover svg {
                    transform: translateX(-5px);
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateX(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                .back-button {
                    animation: fadeIn 0.5s ease;
                }
            `;
            document.head.appendChild(style);
            document.body.appendChild(backButton);

            // Xử lý sự kiện click
            backButton.addEventListener('click', () => {
                // Hiệu ứng fade out khi chuyển trang
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.5s ease';
                
                // Đợi hiệu ứng hoàn thành rồi chuyển trang
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 500);
            });
        }

        // Khởi tạo nút quay lại khi trang load
        document.addEventListener('DOMContentLoaded', () => {
            if (window.location.pathname.includes('gallery.html')) {
                handleBackButton();
            }
        });

        function createParticles() {
            const particles = document.getElementById('particles');
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.width = Math.random() * 5 + 2 + 'px';
                particle.style.height = particle.style.width;
                particle.style.animationDelay = Math.random() * 6 + 's';
                particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
                particles.appendChild(particle);
            }
        }

        // Create confetti
        function createConfetti() {
            const confetti = document.getElementById('confetti');
            const colors = ['#ff6b6b', '#4ecdc4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
            
            for (let i = 0; i < 100; i++) {
                const piece = document.createElement('div');
                piece.className = 'confetti-piece';
                piece.style.left = Math.random() * 100 + '%';
                piece.style.background = colors[Math.floor(Math.random() * colors.length)];
                piece.style.animationDelay = Math.random() * 3 + 's';
                piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
                confetti.appendChild(piece);
            }
        }

        // Create floating hearts
        function createHearts() {
            const hearts = document.getElementById('hearts');
            const heartSymbols = ['💖', '💝', '🌸', '🎀', '✨', '💕', '🌺', '🦋'];
            
            const heartInterval = setInterval(() => {
                const heartsElement = document.getElementById('hearts');
                if (!heartsElement) {
                    clearInterval(heartInterval);
                    return;
                }
                
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
                heart.style.left = Math.random() * 100 + '%';
                heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
                heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
                heartsElement.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.remove();
                    }
                }, 4000);
            }, 300);
        }

        // Create the photo gallery page
        // Hàm điều khiển nhạc trong gallery
        function toggleGalleryMusic() {
            var music = document.getElementById('galleryMusic');
            var toggle = document.getElementById('galleryMusicToggle');
            if (music.paused) {
                music.play();
                toggle.textContent = '🔊';
            } else {
                music.pause();
                toggle.textContent = '🔈';
            }
        }

        function createPhotoGalleryPage() {
            // Dừng nhạc ở trang chính
            var mainMusic = document.getElementById('bgMusic');
            if (mainMusic) {
                mainMusic.pause();
            }

            

            // Bắt đầu phát nhạc cho gallery
            const galleryMusic = document.getElementById('galleryMusic');
            if (galleryMusic) {
                galleryMusic.volume = 0.5; // Set volume to 50%
                galleryMusic.play().catch(function(error) {
                    console.log("Audio autoplay failed due to browser policy:", error);
                });
            }

            // Create sparkles
            const sparkles = document.getElementById('sparkles');
            const sparkleSymbols = ['✨', '⭐', '🌟', '💫', '🎊'];
            
            setInterval(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.innerHTML = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
                sparkle.style.left = Math.random() * 100 + '%';
                sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
                sparkles.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 4000);
            }, 200);
        }

        // Celebration function
        function celebrate() {
            // Add extra confetti burst
            const confetti = document.getElementById('confetti');
            const colors = ['#ff6b6b', '#4ecdc4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
            
            for (let i = 0; i < 50; i++) {
                const piece = document.createElement('div');
                piece.className = 'confetti-piece';
                piece.style.left = Math.random() * 100 + '%';
                piece.style.background = colors[Math.floor(Math.random() * colors.length)];
                piece.style.animationDuration = '2s';
                confetti.appendChild(piece);
                
                setTimeout(() => {
                    piece.remove();
                }, 2000);
            }

            // Transition to photo gallery after confetti
            setTimeout(() => {
                createPhotoGalleryPage();
            }, 1500);
        }

        // Auto-celebration every 10 seconds
        setInterval(() => {
            const hearts = document.querySelectorAll('.heart').length;
            if (hearts < 20) {
                // Add some extra sparkle
                createHearts();
            }
        }, 10000);

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            createParticles();
            createConfetti();
            createHearts();
            
            // Auto start celebration after 2 seconds
            setTimeout(() => {
                const title = document.querySelector('.title');
                title.style.animation = 'titleGlow 1s ease-in-out infinite alternate';
            }, 2000);
        });

        // Add click effects to cake
        document.querySelector('.cake').addEventListener('click', function() {
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });

        // Interactive balloons
        document.querySelectorAll('.balloon').forEach(balloon => {
            balloon.addEventListener('click', function() {
                this.style.animation = 'balloonFloat 0.5s ease-in-out';
                setTimeout(() => {
                    this.style.animation = 'balloonFloat 3s ease-in-out infinite';
                }, 500);
            });
        });