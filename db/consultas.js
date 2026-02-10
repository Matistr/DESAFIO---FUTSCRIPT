const { Pool } = require('pg')

const pool = new Pool({
    host: 'localhost',
    user: 'postgres',
    password: '21323113',
    database: 'futscript',
    allowExitOnIdle: true
})

const getTeams = async () => {
    const consulta = 'SELECT id, name FROM equipos'
    const resultado = await pool.query(consulta)
    return resultado.rows
}

const getPlayers = async (teamID) => {
    const consulta = `
        SELECT j.name, p.name as posicion 
        FROM jugadores j
        INNER JOIN posiciones p ON j.position = p.id
        WHERE j.id_equipo = $1
    `
    const resultado = await pool.query(consulta, [teamID])
    return resultado.rows
}

const addTeam = async (equipo) => {
    const consulta = 'INSERT INTO equipos (name) VALUES ($1)'
    const resultado = await pool.query(consulta, [equipo.name])
    return resultado.rows
}

const addPlayer = async ({ jugador, teamID }) => {
    const consulta = 'INSERT INTO jugadores (id_equipo, name, position) VALUES ($1, $2, $3)'
    const resultado = await pool.query(consulta, [teamID, jugador.name, jugador.position])
    return resultado.rows
}

module.exports = { getTeams, addTeam, getPlayers, addPlayer }