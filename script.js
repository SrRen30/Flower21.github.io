/*
    Lógica para generar el jardín de neón.
    - Crea 3 flores con configuraciones de color variadas.
    - Genera tallos, pasto y estrellas.
    - Maneja la interactividad con efectos de click.
    - Optimizado para diferentes tamaños de pantalla.
    - Nueva distribución de flores: la más alta en el centro, las más pequeñas a los lados.
*/

document.addEventListener('DOMContentLoaded', () => {
    const gardenBed = document.querySelector('.garden-bed');
    const grassContainer = document.querySelector('.grass-container');
    const starField = document.querySelector('.star-field');
    const numFlowers = 3;
    const numPetalsLayers = 3;
    const petalsPerLayer = 12;
    const numParticles = 20;
    const numGrassBlades = 100;
    const numStars = 50;
    let isCoolingDown = false;

    // Configuraciones de las flores para variedad de tonos
    const flowerConfigs = [
        { // Flor 1: La más grande y alta
            size: '180px', petalWidth: '90px', petalHeight: '150px', stemHeight: '35vh',
            sizeMobile: '120px', petalWidthMobile: '60px', petalHeightMobile: '100px',
            petalColors: { start: '#FFD700', mid: '#FFEC8B', end: '#FFFACD' }, 
            centerColors: { start: '#A0522D', end: '#8B4513' },
            glowColors: { petal: 'rgba(255, 223, 0, 0.9)', center: 'rgba(218, 165, 32, 1)' } 
        },
        { // Flor 2: Tamaño y altura media
            size: '150px', petalWidth: '75px', petalHeight: '120px', stemHeight: '30vh',
            sizeMobile: '100px', petalWidthMobile: '50px', petalHeightMobile: '80px',
            petalColors: { start: '#FFC107', mid: '#FFD54F', end: '#FFF3E0' }, 
            centerColors: { start: '#CD853F', end: '#8B4513' }, 
            glowColors: { petal: 'rgba(255, 193, 7, 0.9)', center: 'rgba(255, 160, 0, 1)' } 
        },
        { // Flor 3: La más pequeña y baja
            size: '120px', petalWidth: '60px', petalHeight: '100px', stemHeight: '25vh',
            sizeMobile: '80px', petalWidthMobile: '40px', petalHeightMobile: '60px',
            petalColors: { start: '#FF8C00', mid: '#FFA07A', end: '#FFDAB9' }, 
            centerColors: { start: '#B22222', end: '#8B0000' }, 
            glowColors: { petal: 'rgba(255, 140, 0, 0.9)', center: 'rgba(255, 69, 0, 1)' } 
        }
    ];

    // Función para crear las flores y sus tallos
    function createFlower(config) {
        const flowerWrapper = document.createElement('div');
        flowerWrapper.classList.add('flower-wrapper');
        
        flowerWrapper.style.setProperty('--flower-size', config.size);
        flowerWrapper.style.setProperty('--petal-width', config.petalWidth);
        flowerWrapper.style.setProperty('--petal-height', config.petalHeight);
        flowerWrapper.style.setProperty('--center-size', `${parseInt(config.size) * 0.3}px`);
        flowerWrapper.style.setProperty('--stem-height', config.stemHeight);
        
        flowerWrapper.style.setProperty('--flower-size-mobile', config.sizeMobile);
        flowerWrapper.style.setProperty('--petal-width-mobile', config.petalWidthMobile);
        flowerWrapper.style.setProperty('--petal-height-mobile', config.petalHeightMobile);
        flowerWrapper.style.setProperty('--center-size-mobile', `${parseInt(config.sizeMobile) * 0.3}px`);

        flowerWrapper.style.setProperty('--petal-color-start', config.petalColors.start);
        flowerWrapper.style.setProperty('--petal-color-mid', config.petalColors.mid);
        flowerWrapper.style.setProperty('--petal-color-end', config.petalColors.end);
        flowerWrapper.style.setProperty('--center-color-start', config.centerColors.start);
        flowerWrapper.style.setProperty('--center-color-end', config.centerColors.end);
        flowerWrapper.style.setProperty('--petal-glow-initial', config.glowColors.petal);
        flowerWrapper.style.setProperty('--petal-glow', config.glowColors.petal);
        flowerWrapper.style.setProperty('--center-glow', config.glowColors.center);
        flowerWrapper.style.setProperty('--petal-glow-hover', 'rgba(255,255,0,0.9)');
        flowerWrapper.style.setProperty('--center-glow-hover', 'rgba(255,165,0,1)');
        flowerWrapper.style.setProperty('--petal-glow-clicked', 'rgba(255,255,0,1)');
        flowerWrapper.style.setProperty('--center-glow-clicked', 'rgba(255,165,0,1)');
        
        const flowerDiv = document.createElement('div');
        flowerDiv.classList.add('flower');

        for (let layer = 0; layer < numPetalsLayers; layer++) {
            const zIndexOffset = (numPetalsLayers - 1 - layer);
            const translateYOffset = (layer * 7) + 'px';
            for (let j = 0; j < petalsPerLayer; j++) {
                const petal = document.createElement('div');
                petal.classList.add('petal');
                const rotation = (360 / petalsPerLayer) * j + (layer * 12);
                petal.style.setProperty('--rotation', `${rotation}deg`);
                petal.style.setProperty('--z-index', zIndexOffset);
                petal.style.setProperty('--offset', translateYOffset);
                flowerDiv.appendChild(petal);
            }
        }
        const flowerCenter = document.createElement('div');
        flowerCenter.classList.add('flower-center');
        flowerDiv.appendChild(flowerCenter);

        const stem = document.createElement('div');
        stem.classList.add('stem');

        flowerWrapper.appendChild(flowerDiv);
        flowerWrapper.appendChild(stem);

        flowerWrapper.addEventListener('click', () => {
            if (isCoolingDown) return;
            flowerWrapper.classList.add('clicked');
            isCoolingDown = true;
            for (let k = 0; k < numParticles; k++) {
                setTimeout(() => createParticle(flowerDiv), Math.random() * 300);
            }
            setTimeout(() => {
                isCoolingDown = false;
                flowerWrapper.classList.remove('clicked');
            }, 2000);
        });

        gardenBed.appendChild(flowerWrapper);
    }

    // Función para crear las briznas de pasto
    function createGrass() {
        for (let i = 0; i < numGrassBlades; i++) {
            const blade = document.createElement('div');
            blade.classList.add('blade');
            blade.style.left = `${Math.random() * 100}%`;
            blade.style.height = `${Math.random() * 8 + 8}vh`;
            blade.style.animationDelay = `${Math.random() * -5}s`;
            grassContainer.appendChild(blade);
        }
    }

    // Función para crear partículas
    function createParticle(sourceElement) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const rect = sourceElement.getBoundingClientRect();
        const flowerCenterX = rect.left + rect.width / 2;
        const flowerCenterY = rect.top + rect.height / 2;
        
        particle.style.left = `${flowerCenterX}px`;
        particle.style.top = `${flowerCenterY}px`;
        
        const angle = Math.random() * 2 * Math.PI;
        const radius = Math.random() * 180 + 70;
        const xEnd = Math.cos(angle) * radius;
        const yEnd = Math.sin(angle) * radius;
        
        particle.style.setProperty('--x-end', `${xEnd}px`);
        particle.style.setProperty('--y-end', `${yEnd}px`);
        
        const size = Math.random() * 8 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        document.body.appendChild(particle);
        
        particle.addEventListener('animationend', () => particle.remove());
    }

    // Función para generar estrellas
    function createStars() {
        for (let i = 0; i < numStars; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 80}%`;
            const size = Math.random() * 3 + 1;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.animationDelay = `${Math.random() * -10}s`;
            star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
            star.style.setProperty('--fall-duration', `${Math.random() * 20 + 15}s`);
            star.style.setProperty('--star-drift', `${Math.random() * 100 - 50}px`);
            starField.appendChild(star);
        }
    }
    
    // Iniciar el jardín
    const flowerOrder = [
        flowerConfigs[1], // Flor mediana (izquierda)
        flowerConfigs[0], // Flor grande/alta (centro)
        flowerConfigs[2]  // Flor pequeña/baja (derecha)
    ];

    for (let i = 0; i < numFlowers; i++) {
        createFlower(flowerOrder[i]);
    }
    createGrass();
    createStars();
});