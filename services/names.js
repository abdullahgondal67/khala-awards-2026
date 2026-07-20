function normalizeName(name) {
    return name
        .toLowerCase()
        .trim()
        .replace(/\s+/g, " ");
}

function findExactMatch(input) {

    const search = normalizeName(input);

    return FAMILY.nephews.find(person =>
        normalizeName(person.name) === search
    );

}

function findBestMatch(input) {

    const search = normalizeName(input);

    let bestMatch = null;
    let bestScore = 0;

    FAMILY.nephews.forEach(person => {

        const candidate = normalizeName(person.name);

        let score = 0;

        for (let i = 0; i < Math.min(search.length, candidate.length); i++) {

            if (search[i] === candidate[i]) {
                score++;
            } else {
                break;
            }

        }

        if (score > bestScore) {
            bestScore = score;
            bestMatch = person;
        }

    });

    return bestMatch;

}