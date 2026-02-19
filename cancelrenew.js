/**
 * Retention Popup - Premium Loyalty Flow
 * Integrated with Frame Architecture
 */
(function () {
    'use strict';

    const CONFIG = {
        colors: {
            accent: '#8E6E4A',
            accentGrad: 'linear-gradient(135deg, #8E6E4A, #C7AB8F)',
            textDark: '#262626',
            overlay: 'rgba(0, 0, 0, 0.35)'
        },
        images: {
            step1: 'https://framerusercontent.com/images/Xaqd55V9i5flAkda1O5cSab4wY.webp',
            stepFinal: 'https://framerusercontent.com/images/k4LylU3FIxacVvdn48y0evJB7k.webp'
        },
        redirectUrl: 'https://frameag.com/models'
    };

    const injectStyles = () => {
        const css = `
        .retention-popup-overlay {
            position: fixed; inset: 0; background: ${CONFIG.colors.overlay};
            backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
            z-index: 200000; display: flex; align-items: center; justify-content: center;
            opacity: 0; transition: opacity 0.6s ease; font-family: 'Montserrat', sans-serif;
        }
        .retention-popup-overlay.active { opacity: 1; }
        
        .retention-modal {
            background: #fff; width: 92%; max-width: 460px; border-radius: 30px;
            padding: 32px; box-shadow: 0 20px 50px rgba(0,0,0,0.2);
            transform: scale(0.9) translateY(20px); transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
            text-align: center; color: #1a1a1a; position: relative; overflow: hidden;
        }
        .retention-popup-overlay.active .retention-modal { transform: scale(1) translateY(0); }
        
        .retention-img { width: 100%; max-width: 340px; height: auto; margin-bottom: 24px; border-radius: 15px; }
        
        .retention-title { font-size: 24px; font-weight: 600; margin-bottom: 12px; line-height: 1.2; }
        .retention-desc { font-size: 16px; font-weight: 400; color: #444; margin-bottom: 8px; line-height: 1.5; }
        .retention-highlight { font-weight: 600; color: ${CONFIG.colors.accent}; }
        .retention-footer-msg { font-size: 14px; color: #777; margin-top: 15px; margin-bottom: 25px; }

        .retention-btn-group { display: flex; flex-direction: column; gap: 12px; width: 100%; }
        
        .retention-btn {
            width: 100%; padding: 16px; border-radius: 50px; font-size: 16px; font-weight: 600;
            cursor: pointer; border: none; transition: all 0.3s ease; text-align: center;
        }
        .retention-btn-primary { background: ${CONFIG.colors.accentGrad}; color: #fff; }
        .retention-btn-primary:hover { opacity: 0.9; transform: translateY(-2px); }
        
        .retention-btn-outline { 
            background: transparent; border: 2px solid ${CONFIG.colors.accent}; 
            color: ${CONFIG.colors.textDark}; 
        }
        .retention-btn-outline:hover { background: rgba(142, 110, 74, 0.05); }

        .retention-input {
            width: 100%; padding: 16px 24px; border-radius: 999px; border: 2px solid #eee;
            font-size: 16px; text-align: center; margin-bottom: 20px; outline: none;
            transition: border-color 0.3s; font-family: inherit;
        }
        .retention-input:focus { border-color: ${CONFIG.colors.accent}; }

        /* Loader */
        .retention-loader-container { padding: 40px 0; }
        .retention-spinner {
            width: 40px; height: 40px; border: 4px solid #f3f3f3;
            border-top: 4px solid ${CONFIG.colors.accent}; border-radius: 50%;
            animation: ret-spin 1s linear infinite; margin: 0 auto 15px;
        }
        @keyframes ret-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        
        .retention-step-hidden { display: none; }
        
        @media (max-width: 480px) {
            .retention-modal { padding: 24px; width: 88%; }
            .retention-title { font-size: 22px; }
            .retention-img { max-width: 80%; }
        }
        `;
        const style = document.createElement('style');
        style.textContent = css;
        document.head.appendChild(style);
    };

    const RetentionPopup = {
        state: {
            userName: '',
            currentStep: 1
        },

        init() {
            injectStyles();
            this.render();
            document.body.style.overflow = 'hidden';
        },

        close() {
            const overlay = document.querySelector('.retention-popup-overlay');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => overlay.remove(), 800);
        },

        async nextStep(step) {
            const container = document.getElementById('retention-content');
            container.style.opacity = '0';
            
            await new Promise(r => setTimeout(r, 300));
            this.state.currentStep = step;
            this.renderStepContent();
            container.style.opacity = '1';
        },

        handleCouponRequest() {
            this.nextStep('loader');
            setTimeout(() => this.nextStep('nameInput'), 1500);
        },

        handleNameSubmit() {
            const input = document.getElementById('retention-user-name');
            const val = input.value.trim();
            const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]{2,}$/;

            if (!nameRegex.test(val)) {
                input.style.borderColor = '#e74c3c';
                return;
            }

            this.state.userName = val;
            this.nextStep('transition');
            
            const messages = ["Preparando seu cupom...", "Experiência Frame...", "Quase pronto!"];
            let i = 0;
            const msgEl = document.getElementById('retention-trans-msg');
            
            const interval = setInterval(() => {
                if (i < messages.length - 1) {
                    i++;
                    msgEl.textContent = messages[i];
                } else {
                    clearInterval(interval);
                    this.nextStep('final');
                }
            }, 800);
        },

        renderStepContent() {
            const container = document.getElementById('retention-content');
            let html = '';

            switch (this.state.currentStep) {
                case 1:
                    html = `
                        <img src="${CONFIG.images.step1}" class="retention-img" alt="Frame">
                        <h2 class="retention-title">Vamos sentir sua falta!</h2>
                        <p class="retention-desc">Antes de ir, que tal um desconto de</p>
                        <p class="retention-desc"><span class="retention-highlight">30% OFF</span> para um agendamento no próximo mês de assinatura <span class="retention-highlight">Premium</span>?</p>
                        <p class="retention-footer-msg">Estaremos sempre esperando por você.</p>
                        <div class="retention-btn-group">
                            <button class="retention-btn retention-btn-primary" id="btn-get-coupon">Quero o cupom</button>
                            <button class="retention-btn retention-btn-outline" id="btn-continue-cancel">Continuar cancelamento</button>
                        </div>
                    `;
                    break;
                
                case 'loader':
                    html = `
                        <div class="retention-loader-container">
                            <div class="retention-spinner"></div>
                            <p>Validando oferta...</p>
                        </div>
                    `;
                    break;

                case 'nameInput':
                    html = `
                        <h2 class="retention-title">Só mais um detalhe...</h2>
                        <p class="retention-desc" style="margin-bottom:20px;">Como você gostaria de ser chamado?</p>
                        <input type="text" id="retention-user-name" class="retention-input" placeholder="Seu nome" autofocus>
                        <button class="retention-btn retention-btn-primary" id="btn-submit-name">Continuar</button>
                    `;
                    break;

                case 'transition':
                    html = `
                        <div class="retention-loader-container">
                            <div class="retention-spinner"></div>
                            <p id="retention-trans-msg">Preparando seu cupom...</p>
                        </div>
                    `;
                    break;

                case 'final':
                    html = `
                        <img src="${CONFIG.images.stepFinal}" class="retention-img" alt="Success">
                        <h2 class="retention-title">Aproveite seu cupom, ${this.state.userName}!</h2>
                        <p class="retention-desc">Forneça esse cupom ou uma captura dessa tela em seu próximo agendamento na plataforma.</p>
                        <div class="retention-btn-group" style="margin-top:25px;">
                            <button class="retention-btn retention-btn-primary" id="btn-finish-redirect">Certo, fechar</button>
                        </div>
                    `;
                    break;
            }

            container.innerHTML = html;
            this.bindStepEvents();
        },

        bindStepEvents() {
            const btnCoupon = document.getElementById('btn-get-coupon');
            const btnCancel = document.getElementById('btn-continue-cancel');
            const btnName = document.getElementById('btn-submit-name');
            const btnFinish = document.getElementById('btn-finish-redirect');

            if (btnCoupon) btnCoupon.onclick = () => this.handleCouponRequest();
            if (btnCancel) btnCancel.onclick = () => this.close();
            if (btnName) btnName.onclick = () => this.handleNameSubmit();
            if (btnFinish) {
                btnFinish.onclick = () => {
                    this.close();
                    setTimeout(() => window.location.href = CONFIG.redirectUrl, 600);
                };
            }
        },

        render() {
            const overlay = document.createElement('div');
            overlay.className = 'retention-popup-overlay';
            overlay.id = 'retention-overlay';
            
            overlay.innerHTML = `
                <div class="retention-modal" id="retention-modal">
                    <div id="retention-content" style="transition: opacity 0.3s ease;"></div>
                </div>
            `;

            document.body.appendChild(overlay);
            this.renderStepContent();

            // Trigger animation
            requestAnimationFrame(() => overlay.classList.add('active'));

            // Click outside
            overlay.onclick = (e) => {
                if (e.target.id === 'retention-overlay' && this.state.currentStep === 1) {
                    this.close();
                }
            };
        }
    };

    // Auto-init
    RetentionPopup.init();

})();