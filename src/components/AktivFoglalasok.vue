<script setup>
import { hotelState } from '../state/hotelState';



const state = hotelState();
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
                        <th scope="col">Azonosító</th>
                        <th scope="col">Vendég</th>
                        <th scope="col">Szoba</th>
                        <th scope="col">Időszak</th>
                        <th scope="col">Fő</th>
                        <th scope="col"><span class="visually-hidden">Műveletek</span></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="r in state.getReservations()">
                        <td class="reservation-id">#{{ r.getId() }}</td>
                        <td class="guest-name">{{ r.getName() }}</td>
                        <td>
                            <span class="room-number">{{ r.getRoomNumber() }}</span>
                            <span class="room-type">
                                {{ }}
                            </span>
                        </td>
                        <td class="date-range">
                            {{r.getArriveDate() }}
                            <span aria-hidden="true">→</span>
                            {{ r.getLeaveDate() }}
                        </td>
                        <td>{{r.getNumberOfGuests() }}</td>
                        <td>
                            <div class="reservation-actions">
                                <button type="button" class="action-button edit-button"
                                    :aria-label="`foglalásának módosítása`">
                                    ✎
                                </button>
                                <button type="button" class="action-button delete-button"
                                    :aria-label="`foglalásának törlése`">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                        <path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                                    </svg>
                                </button>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td colspan="6" class="empty-state">
                        </td>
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