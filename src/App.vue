<script setup>
import Room from './classes/Room.js';
import AktivFoglalasok from './components/AktivFoglalasok.vue';
import SzobakElerhetosege from './components/SzobakElerhetosege.vue';
import UjFoglalas from './components/UjFoglalas.vue';
import { roomsData } from './data/roomsData.js';
import { ref } from 'vue';
import { hotelState } from './state/hotelState.js';
import { reservationsData } from './data/reservationData.js';
import Reservation from './classes/Reservation.js';


const state = hotelState();

const init = ()=>{
    for (let i = 0; i < roomsData.length; i++) {
        const r = new Room(roomsData[i].number, roomsData[i].typeOfRoom, roomsData[i].capacity, roomsData[i].price);
        state.addRoom(r);
    }

    for (let i = 0; i < reservationsData.length; i++) {
        var c = reservationsData[i];
        state.addReservation(new Reservation(c.id, c.name, c.roomNumber, c.arriveDate, c.leaveDate, c.numberOfGuests))
        
    }
}
    

init()
</script>

<template>
    <header>
        <nav class="navbar bg-body-tertiary">
            <div class="container-fluid">
                <a class="navbar-brand padl">Harmónia</a>
                <form class="d-flex padr" role="search">
                    <button type="button" class="btn opcio">Szobák</button>
                    <button type="button" class="btn opcio">Foglalások</button>
                    <button type="button" class="btn btn-light">+Új foglalás</button>
                </form>
            </div>
        </nav>
        <div class="p-5">
            <div class="d-flex flex-wrap">
                <div>
                    <p class="sneaky-cim">🔆 recepciós munkafelület</p>
                    <h1>
                        Minden foglalás <br> <i>Egy helyen.</i>
                    </h1>
                    <p class="leiras">Tekintse át a szobák állapotát, kezelje a vendégek foglalásait gyorsan és
                        magabiztosan.
                    </p>
                </div>
                <div class="d-flex infok m-5">
                    <div class="col  border-end text-center p-4">
                        <p class="adat">{{  }}</p>
                        <p class="kicsi">szoba</p>
                    </div>
                    <div class="col  border-end text-center p-4">
                        <p class="adat">{{  }}</p>
                        <p class="kicsi">foglalás</p>
                    </div>
                    <div class="col  text-center p-4">
                        <p class="adat">{{  }}</p>
                        <p class="kicsi">szabad most</p>
                    </div>
                </div>
            </div>
        </div>
    </header>
    <main class="bg-light">
        <SzobakElerhetosege/>
        <UjFoglalas/>
        <AktivFoglalasok />
    </main>
    <footer>
        <div class="container text-center">
            <div class="row align-items-start">
                <div class="col">
                    &copy; 2026 Harmonia Hotel
                </div>
                <div class="col">
                    Minden jog fenntartva!
                </div>
                <div class="col">
                    Recepciós foglaláskezelő
                </div>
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