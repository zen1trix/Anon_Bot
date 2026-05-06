const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

document.body.style.backgroundColor = tg.backgroundColor || "#0f172a";

let currentActiveCard = null;

// Функция открытия шторки
function openReply(btn) {
    const card = btn.closest('.message-card');
    
    if (card.classList.contains('is-done')) {
        tg.showAlert("Это сообщение уже обработано.");
        return;
    }

    currentActiveCard = card;
    document.getElementById('reply-sheet').classList.add('active');
    tg.HapticFeedback.impactOccurred('medium');
}

// Пометить как прочитанное
function markAsRead(btn) {
    const card = btn.closest('.message-card');
    if (card.classList.contains('is-done')) return;

    card.classList.add('is-done');
    const actions = card.querySelector('.card-actions');
    actions.innerHTML = '<button class="btn btn-status">Сообщение прочитано</button>';
    
    tg.HapticFeedback.notificationOccurred('success');
}

// Отправить ответ
function sendReply() {
    const text = document.getElementById('reply-text').value;
    if (text.trim() === "") {
        tg.showAlert("Введите текст ответа");
        return;
    }

    // Отправка данных в Telegram
    tg.sendData(JSON.stringify({
        action: "reply",
        text: text
    }));

    if (currentActiveCard) {
        currentActiveCard.classList.add('is-done');
        const actions = currentActiveCard.querySelector('.card-actions');
        actions.innerHTML = '<button class="btn btn-status">Вы ответили на это сообщение</button>';
    }

    tg.HapticFeedback.notificationOccurred('success');
    closeSheetForce();
    document.getElementById('reply-text').value = "";
}

function closeSheet(event) {
    if (event.target.classList.contains('bottom-sheet')) closeSheetForce();
}

function closeSheetForce() {
    document.getElementById('reply-sheet').classList.remove('active');
}
