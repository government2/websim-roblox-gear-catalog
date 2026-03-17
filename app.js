import { fetchGears } from './api.js';
import { createGearCard, renderGearDetails } from './components.js';
import { createIcons, X } from 'lucide';

class GearCatalogApp {
    constructor() {
        this.grid = document.getElementById('gear-grid');
        this.loadingTrigger = document.getElementById('loading-trigger');
        this.modal = document.getElementById('detail-modal');
        this.modalContent = document.getElementById('gear-details');
        this.closeModalBtn = document.getElementById('close-modal');
        this.itemCountSpan = document.getElementById('item-count');
        
        this.nextCursor = '';
        this.isLoading = false;
        this.itemsLoaded = 0;

        this.init();
    }

    async init() {
        createIcons({
            icons: { X }
        });

        this.setupEventListeners();
        await this.loadMore();
        this.setupIntersectionObserver();
    }

    setupEventListeners() {
        // Modal close
        this.closeModalBtn.addEventListener('click', () => this.hideModal());
        
        // Click outside modal to close
        this.modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay')) {
                this.hideModal();
            }
        });

        // Event delegation for gear cards
        this.grid.addEventListener('click', (e) => {
            const card = e.target.closest('.gear-card');
            if (card) {
                const gearData = JSON.parse(card.dataset.gear);
                this.showDetails(gearData);
            }
        });
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !this.isLoading && this.nextCursor) {
                this.loadMore();
            }
        }, { threshold: 0.1 });

        observer.observe(this.loadingTrigger);
    }

    async loadMore() {
        if (this.isLoading) return;
        
        this.isLoading = true;
        this.loadingTrigger.style.display = 'flex';

        const result = await fetchGears(this.nextCursor);
        
        result.data.forEach(gear => {
            const card = createGearCard(gear);
            this.grid.appendChild(card);
        });

        this.nextCursor = result.nextPageCursor;
        this.itemsLoaded += result.data.length;
        this.itemCountSpan.textContent = `${this.itemsLoaded} items loaded`;
        
        this.isLoading = false;
        
        if (!this.nextCursor) {
            this.loadingTrigger.style.display = 'none';
        }
    }

    showDetails(gear) {
        this.modalContent.innerHTML = renderGearDetails(gear);
        this.modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent scroll under modal
        this.playClickSound();
    }

    hideModal() {
        this.modal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    playClickSound() {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.05);

        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    }
}

new GearCatalogApp();