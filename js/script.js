document.addEventListener('DOMContentLoaded', () => {
    const modalElement = document.getElementById('myModal');
    const modalImageElement = document.getElementById('modalImage');
    const modalTitleElement = document.getElementById('modalTitle');
    const modalMaterialElement = document.getElementById('modalMaterial');
    const closeButtonElement = document.querySelector('.close');
    const zoomLensElement = document.querySelector('.zoom-lens');
    const zoomFactor = 2;

    const paintingCards = document.querySelectorAll('.painting-card');
    if (!modalElement || !modalImageElement || !zoomLensElement || paintingCards.length === 0) {
        return;
    }

    paintingCards.forEach((card) => {
        const imageElement = card.querySelector('img');
        const titleText = card.dataset.title || 'Untitled';
        const materialText = card.dataset.material || 'Unknown material';

        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${titleText}, ${materialText}. ${imageElement.alt}`);

        const overlayElement = document.createElement('div');
        overlayElement.className = 'hover-meta';
        overlayElement.innerHTML = `
            <span class="title" lang="cs">${titleText}</span>
            <span class="material">${materialText}</span>
        `;
        card.appendChild(overlayElement);

        card.addEventListener('click', () => {
            showModal(imageElement, titleText, materialText);
        });

        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                showModal(imageElement, titleText, materialText);
            }
        });
    });

    function showModal(image, titleText, materialText) {
        const imageSrc = image.src;
        modalImageElement.src = imageSrc;
        modalImageElement.alt = image.alt;
        zoomLensElement.style.backgroundImage = `url(${imageSrc})`;
        modalTitleElement.textContent = titleText;
        modalMaterialElement.textContent = materialText;
        modalElement.showModal();
    }

    modalElement.addEventListener('click', (event) => {
        if (event.target === modalElement || closeButtonElement?.contains(event.target)) {
            modalElement.close();
        }
    });

    modalElement.addEventListener('close', hideZoom);
    window.addEventListener('resize', hideZoom);
    modalImageElement.addEventListener('pointerdown', handleZoom);
    modalImageElement.addEventListener('pointermove', handleZoom);
    modalImageElement.addEventListener('pointerup', hideZoom);
    modalImageElement.addEventListener('pointercancel', hideZoom);
    modalImageElement.addEventListener('pointerleave', hideZoom);

    function hideZoom() {
        zoomLensElement.style.display = 'none';
    }

    function handleZoom(event) {
        if (!event.isPrimary || !modalImageElement.naturalWidth) return;

        const { offsetX, offsetY } = event;
        const { width, height, offsetLeft, offsetTop } = modalImageElement;
        const size = Math.min(180, width, height);

        // Center the lens and its magnified crop independently at the image edges.
        function offset(point, length, scale = 1) {
            return Math.max(0, Math.min(point * scale - size / 2, length * scale - size));
        }

        const { style } = zoomLensElement;
        style.width = `${size}px`;
        style.height = `${size}px`;
        style.left = `${offsetLeft + offset(offsetX, width)}px`;
        style.top = `${offsetTop + offset(offsetY, height)}px`;
        style.backgroundSize = `${width * zoomFactor}px ${height * zoomFactor}px`;
        style.backgroundPosition =
            `-${offset(offsetX, width, zoomFactor)}px -${offset(offsetY, height, zoomFactor)}px`;
        style.display = 'block';
    }
});
