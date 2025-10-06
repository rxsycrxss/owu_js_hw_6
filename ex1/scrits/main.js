const suits = ['spade', 'diamond', 'heart', 'club'];
const values = ['6', '7', '8', '9', '10', 'jack', 'queen', 'king', 'ace'];

const cards = [];
for (const suit of suits) {
    for (const value of values) {
        const card = {cardSuit: suit, value: value};
        if (suit === 'heart' || suit === 'diamond') {
            card.color = 'red';
        } else {
            card.color = 'black';
        }
        cards.push(card);
    }
}

// Показуємо всю колоду
console.log(cards);

//піковий туз
console.log("Піковий туз:", cards.find(card => card.value === 'ace' && card.cardSuit === 'spade'));

//всі шістки
console.log("Всі шістки:", cards.filter(card => card.value === '6'));

//всі червоні карти
console.log("Всі червоні карти:", cards.filter(card => card.color === 'red'));

//всі буби
console.log("Всі буби:", cards.filter(card => card.cardSuit === 'diamond'));

//всі трефи від 9 та більше
console.log("Всі трефи від 9 та більше:", cards.filter(card => card.cardSuit === 'club' && ['9', '10', 'jack', 'queen', 'king', 'ace'].includes(card.value)));
