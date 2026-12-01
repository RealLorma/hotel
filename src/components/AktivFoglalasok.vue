<script setup>
import { computed, ref } from 'vue';
import { hotelState } from '../state/hotelState';
import Reservation from '../classes/Reservation';

const state = hotelState();
const keresesiSzoveg = ref("");
const editingId = ref(null);
const editName = ref("");
const editRoom = ref("");
const editGuests = ref("");
const editArrival = ref("");
const editDeparture = ref("");

const filteredReservations = computed(() => {
    const search = keresesiSzoveg.value.trim().toLowerCase();
    return [...state.getReservations()]
        .filter(reservation => reservation.getName().toLowerCase().includes(search))
        .sort((a, b) => a.getArriveDate().localeCompare(b.getArriveDate()));
});

const getRoomType = (roomNumber) => {
    const room = state.getRoom(roomNumber);
    return room ? room.getTypeOfRoom() : "Ismeretlen";
};

const removeReservation = (reservation) => {
    if (confirm(`${reservation.getName()} foglalásának törlése?`)) {
        state.removeReservation(reservation.getId());
    }
};

const startEdit = (reservation) => {
    editingId.value = reservation.getId();
    editName.value = reservation.getName();
    editRoom.value = reservation.getRoomNumber();
    editGuests.value = reservation.getNumberOfGuests();
    editArrival.value = reservation.getArriveDate();
    editDeparture.value = reservation.getLeaveDate();
};

const cancelEdit = () => {
    editingId.value = null;
};

const saveEdit = (reservation) => {
    const room = state.getRoom(editRoom.value);
    if (!editName.value.trim() || !editArrival.value || !editDeparture.value || !editGuests.value) {
        alert("Minden mező kitöltése kötelező!");
        return;
    }
    if (editArrival.value >= editDeparture.value) {
        alert("A távozás dátuma későbbi kell legyen az érkezésnél!");
        return;
    }
    if (!room || Number(editGuests.value) > room.getCapacity()) {
        alert(`Ez a szoba legfeljebb ${room?.getCapacity() || 0} vendéget fogadhat!`);
        return;
    }
    if (!state.isRoomAvailable(editRoom.value, editArrival.value, editDeparture.value, reservation.getId())) {
        alert("A szoba már foglalt a választott időszakban!");
        return;
    }

    state.updateReservation(reservation.getId(), new Reservation(
        reservation.getId(), editName.value.trim(), editRoom.value,
        editArrival.value, editDeparture.value, Number(editGuests.value)
    ));
    cancelEdit();
};
</script>

<template>
    <section id="aktiv-foglalasok" class="reservations-section" aria-labelledby="reservations-title">
        <div class="reservations-heading">
            <div>
                <p class="eyebrow">Nyilvántartás</p>
                <h2 id="reservations-title">Aktív foglalások</h2>
                <p>Érkezési dátum szerint rendezve.</p>
            </div>
            <label class="search-field">
                <span class="visually-hidden">Keresés vendég neve alapján</span>
                <input v-model="keresesiSzoveg" type="search" placeholder="Keresés vendégnév alapján...">
            </label>
        </div>

        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Azonosító</th>
                        <th>Vendég</th>
                        <th>Szoba</th>
                        <th>Időszak</th>
                        <th>Fő</th>
                        <th><span class="visually-hidden">Műveletek</span></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="reservation in filteredReservations" :key="reservation.getId()">
                        <template v-if="editingId === reservation.getId()">
                            <td class="reservation-id">#{{ reservation.getId() }}</td>
                            <td><input v-model="editName" class="edit-input" aria-label="Vendég neve"></td>
                            <td>
                                <select v-model="editRoom" class="edit-input" aria-label="Szoba">
                                    <option v-for="room in state.getRooms()" :key="room.getNumber()" :value="room.getNumber()">
                                        {{ room.getNumber() }}
                                    </option>
                                </select>
                            </td>
                            <td>
                                <div class="edit-date-row">
                                    <input v-model="editArrival" type="date" class="edit-input">
                                    <input v-model="editDeparture" type="date" class="edit-input">
                                </div>
                            </td>
                            <td>
                                <input v-model="editGuests" type="number" min="1" class="edit-input guests-input">
                            </td>
                            <td>
                                <div class="reservation-actions">
                                    <button type="button" class="action-button save-button" title="Mentés" @click="saveEdit(reservation)">✓</button>
                                    <button type="button" class="action-button cancel-button" title="Mégse" @click="cancelEdit">×</button>
                                </div>
                            </td>
                        </template>
                        <template v-else>
                            <td class="reservation-id">#{{ reservation.getId() }}</td>
                            <td class="guest-name">{{ reservation.getName() }}</td>
                            <td>
                                <span class="room-number">{{ reservation.getRoomNumber() }}</span>
                                <span class="room-type">{{ getRoomType(reservation.getRoomNumber()) }}</span>
                            </td>
                            <td class="date-range">
                                {{ reservation.getArriveDate() }}
                                <span>→</span>
                                {{ reservation.getLeaveDate() }}
                            </td>
                            <td>{{ reservation.getNumberOfGuests() }}</td>
                            <td>
                                <div class="reservation-actions">
                                    <button type="button" class="action-button edit-button" :aria-label="`${reservation.getName()} foglalásának módosítása`" @click="startEdit(reservation)">✎</button>
                                    <button type="button" class="action-button delete-button" :aria-label="`${reservation.getName()} foglalásának törlése`" @click="removeReservation(reservation)">
                                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                            <path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                                        </svg>
                                    </button>
                                </div>
                            </td>
                        </template>
                    </tr>
                    <tr v-if="filteredReservations.length === 0">
                        <td colspan="6" class="empty-state">Nincs találat.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
</template>

<style scoped>
.reservations-section {
    max-width: 1200px;
    margin: 56px auto 0;
}

.reservations-heading {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 20px;
}

.eyebrow {
    margin: 0 0 6px;
    color: #bf813c;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.reservations-heading h2 {
    margin: 0 0 4px;
    color: #173f36;
    font-family: Georgia, serif;
    font-size: clamp(1.7rem, 3vw, 2.2rem);
}

.reservations-heading p:last-child {
    margin: 0;
    color: #71817c;
    font-size: 0.85rem;
}

.search-field {
    width: min(280px, 100%);
}

.search-field input {
    width: 100%;
    min-height: 40px;
    padding: 8px 12px;
    border: 1px solid #dce5e0;
    border-radius: 7px;
    background: white;
    color: #25443d;
    font: inherit;
    font-size: 0.82rem;
}

.table-wrap {
    overflow-x: auto;
    border: 1px solid #e1e9e5;
    border-radius: 13px;
    background: white;
    box-shadow: 0 3px 14px rgb(23 63 54 / 5%);
}

table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

th {
    padding: 14px 16px;
    background: #f3f7f5;
    color: #71817c;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    white-space: nowrap;
}

td {
    padding: 14px 16px;
    border-top: 1px solid #edf1ef;
    color: #263d36;
    font-size: 0.82rem;
    white-space: nowrap;
}

.reservation-id {
    color: #173f36;
    font-weight: 700;
}

.guest-name {
    font-weight: 600;
}

.room-number,
.room-type {
    display: block;
}

.room-type {
    margin-top: 2px;
    color: #71817c;
    font-size: 0.72rem;
}

.date-range {
    display: flex;
    align-items: center;
    gap: 8px;
}

.date-range span {
    color: #71817c;
}

.reservation-actions {
    display: flex;
    gap: 7px;
}

.action-button {
    display: grid;
    width: 30px;
    height: 30px;
    place-items: center;
    border: 1px solid;
    border-radius: 5px;
    background: white;
    font-size: 1rem;
    cursor: pointer;
}

.action-button svg {
    width: 16px;
    height: 16px;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 1.7;
}

.edit-button {
    border-color: #9ab8ff;
    color: #3269db;
}

.delete-button {
    border-color: #efaaaa;
    color: #cb5555;
}

.empty-state {
    padding: 30px 16px;
    color: #71817c;
    text-align: center;
}

.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    clip-path: inset(50%);
}

.edit-input {
    width: 100%;
    padding: 8px;
    border: 1px solid #dce5e0;
    border-radius: 7px;
    font: inherit;
    font-size: 0.82rem;
    color: #25443d;
}

.edit-date-row {
    display: flex;
    gap: 8px;
}

.guests-input {
    -moz-appearance: textfield;
}

.guests-input::-webkit-outer-spin-button,
.guests-input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
}

@media (max-width: 600px) {
    .reservations-heading {
        align-items: stretch;
        flex-direction: column;
    }

    .search-field {
        width: 100%;
    }

    th,
    td {
        padding: 12px 10px;
    }
}
</style>