document.querySelectorAll('#general .block .num').forEach((badge, index) => { badge.textContent = String(index + 1).padStart(2, '0'); });
