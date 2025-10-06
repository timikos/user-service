export const wsConnection = new WebSocket("ws://localhost:8999");

export const connectWs = () => {
    wsConnection.onopen = function() {
        console.log("Соединение установлено.");
    };

    wsConnection.onclose = function(event) {
        if (event.wasClean) {
            console.log('Соединение закрыто чисто');
        } else {
            console.log('Обрыв соединения');
        }
        console.log('Код: ' + event.code + ' причина: ' + event.reason);
    };

    wsConnection.onerror = function(error: any) {
        console.log("Ошибка " + error.message);
    };

    wsConnection.onmessage = function(event) {
        console.log(event.data)
        if (event.data === 'ws') {
            alert('ws-on')
        }
    };
}


