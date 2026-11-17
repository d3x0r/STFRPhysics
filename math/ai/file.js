// Physical Constants (Scaled for simulation)
const C = 100;           // Speed of gravity/light
const V_SUN_VEC = { x: 0.37, y: 0 }; // 370km/s scaled (0.0037 * C)
const G = 1;             // Gravitational constant
const M_SUN = 5000;      // Mass of Sun

function getRetardedSun(mercuryPos, sunPos) {
    let dt = 0;
    let retardedPos = { x: sunPos.x, y: sunPos.y };
    
    // Iterate 3 times to converge on the retarded position
    for (let i = 0; i < 3; i++) {
        let dist = Math.hypot(mercuryPos.x - retardedPos.x, mercuryPos.y - retardedPos.y);
        dt = dist / C; 
        // Look back: Where was the sun 'dt' seconds ago?
        retardedPos.x = sunPos.x - V_SUN_VEC.x * dt;
        retardedPos.y = sunPos.y - V_SUN_VEC.y * dt;
    }
    return retardedPos;
}


