<script setup>
import Room from './classes/Room.js';
import AktivFoglalasok from './components/AktivFoglalasok.vue';
import SzobakElerhetosege from './components/SzobakElerhetosege.vue';
import UjFoglalas from './components/UjFoglalas.vue';
import { roomsData } from './data/roomsData.js';
import { computed } from 'vue';
import { hotelState } from './state/hotelState.js';
import { reservationsData } from './data/reservationData.js';
import Reservation from './classes/Reservation.js';

const state = hotelState();

const init = () => {
    roomsData.forEach(roomData => {
        state.addRoom(new Room(roomData.number, roomData.typeOfRoom, roomData.capacity, roomData.price));
    });

    if (state.getReservations().length === 0) {
        reservationsData.forEach(reservationData => {
            state.addReservation(new Reservation(
                reservationData.id,
                reservationData.name,
                reservationData.roomNumber,
                reservationData.arriveDate,
                reservationData.leaveDate,
                reservationData.numberOfGuests
            ));
        });
    }
};

init();

const today = new Date().toISOString().slice(0, 10);
const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
const roomCount = computed(() => state.getRooms().length);
const reservationCount = computed(() => state.getReservations().length);
const freeRoomCount = computed(() => state.getRooms().filter(room =>
    state.isRoomAvailable(room.getNumber(), today, tomorrow)
).length);

const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
</script>

<template>
    <header>
        <nav class="navbar bg-body-tertiary">
            <div class="container-fluid">
                <a class="navbar-brand padl" href="#">Harmónia</a>
                <form class="d-flex padr" role="search" @submit.prevent>
                    <button type="button" class="btn opcio" @click="scrollTo('szobak')">Szobák</button>
                    <button type="button" class="btn opcio" @click="scrollTo('aktiv-foglalasok')">Foglalások</button>
                    <button type="button" class="btn btn-light" @click="scrollTo('uj-foglalas')">+Új foglalás</button>
                </form>
            </div>
        </nav>
        <div class="p-5">
            <div class="d-flex flex-wrap">
                <div>
                    <p class="sneaky-cim">🔆 recepciós munkafelület</p>
                    <h1>Minden foglalás <br> <i>Egy helyen.</i></h1>
                    <p class="leiras">Tekintse át a szobák állapotát, kezelje a vendégek foglalásait gyorsan és magabiztosan.</p>
                </div>
                <div class="d-flex infok m-5">
                    <div class="col border-end text-center p-4">
                        <p class="adat">{{ roomCount }}</p><p class="kicsi">szoba</p>
                    </div>
                    <div class="col border-end text-center p-4">
                        <p class="adat">{{ reservationCount }}</p><p class="kicsi">foglalás</p>
                    </div>
                    <div class="col text-center p-4">
                        <p class="adat">{{ freeRoomCount }}</p><p class="kicsi">szabad most</p>
                    </div>
                </div>
            </div>
        </div>
    </header>
    <main class="bg-light">
        <div id="szobak"><SzobakElerhetosege /></div>
        <div id="uj-foglalas"><UjFoglalas /></div>
        <AktivFoglalasok />
    </main>
    <footer>
        <div class="container text-center py-3">
            <div class="row align-items-start">
                <div class="col">&copy; 2026 Harmonia Hotel</div>
                <div class="col">Minden jog fenntartva!</div>
                <div class="col">Recepciós foglaláskezelő</div>
            </div>
        </div>
    </footer>
</template>

<style scoped>

h1{
    font-family: Georgia, serif;
    font-size: 50px;
}

.padl{
    padding-left: 50px;
}
.padr{
    padding-right: 50px;
}

.adat{
    font-size: 50px;
}

.kicsi{
    font-size: 10px;
    color: #b6b5b5;
}

.infok{
    border: #ffffff solid 1px;
    border-radius: 20px;
    background-color: #25443d;
    margin-right: 10%;
    height: fit-content;
    align-content: center;
}


footer {
    position: sticky;
    background-color: #25443d;
    color: #ffff;
}

header {
    background-color: #25443d;
    color: #ffff;
}

i {
    color: #f0d5ad;
}

.sneaky-cim {
    font-variant: small-caps;
    color: orange;
    font-size: 12px;
    letter-spacing: 2px;
}

.navbar-brand {
    color: #ffff !important;
}

.navbar {
    background-color: #153f36 !important;
}

.leiras {
    padding-top: 15px;
    font-size: 14px;
    color: #b6b5b5;
}

.opcio {
    color: white;
}
</style>