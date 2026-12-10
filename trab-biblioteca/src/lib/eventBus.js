export function criarEventBus(){
    const observadores = {}

    return {
        subscribe(evento, callback){
            if (observadores[evento])
            observadores[evento] = [];
            observadores[evento].push(callback);
        },
        emitir(evento, dado) {
            (observadores[evento] || []).forEach(callback => { callback(dado)});
        }
    }
}

export const eventBus = criarEventBus()