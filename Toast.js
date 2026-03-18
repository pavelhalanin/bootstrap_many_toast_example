class Toast {
    static id_root = "root_toast_111";

    static main() {
        try {
            document.querySelectorAll(`#${this.id_root}`).forEach(e => e.remove());
            const DIV = document.createElement('div');
            DIV.setAttribute('class', "toast-container position-fixed bottom-0 end-0 p-3");
            DIV.innerHTML = /* html */ `
                <div id="${this.id_root}" class="toast-container position-fixed bottom-0 end-0 p-3"></div>
            `;

            document.body.appendChild(DIV);
        } catch (exception) {
            console.error(exception)
            alert(exception);
        }
    }

    static showDynamicToast(type = 'primary') {
        try {
            const TITLE = 'Title';
            const MESSAGE = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptatem inventore ab accusamus veritatis assumenda velit aliquid dolor incidunt rerum beatae, neque quam voluptatum minima perferendis quibusdam illum in id eligendi suscipit tenetur, debitis praesentium a.";

            // Создаем уникальный ID на основе времени
            const toastId = 'toast-' + Date.now();

            // Создаем HTML тоста
            const toastHtml = `
                <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
                    <div class="toast-header bg-${type} text-white">
                        <strong class="me-auto">${TITLE}</strong>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
                    </div>
                    <div class="toast-body">
                        ${MESSAGE}
                    </div>
                </div>
            `;

            const container = document.getElementById(this.id_root);
            if (!container) {
                alert(MESSAGE);
                return;
            }
            container.insertAdjacentHTML('beforeend', toastHtml);

            const toastElement = document.getElementById(toastId);
            const toast = new bootstrap.Toast(toastElement);
            toast.show();

            toastElement.addEventListener('hidden.bs.toast', function () {
                this.remove();
            });
        } catch (exception) {
                 console.error(exception)
            alert(exception);
        }
    }
}