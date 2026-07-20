async function saveVote(vote) {

    try {

        const docRef = db
            .collection("votes")
            .doc(vote.voter);

        const existing = await docRef.get();

        if (existing.exists) {

            return {

                success: false,

                reason: "already-voted"

            };

        }

        await docRef.set(vote);

        return {

            success: true

        };

    }

    catch (error) {

        console.error(error);

        return {

            success: false,

            reason: "firebase-error"

        };

    }

}

async function getAllVotes() {

    try {

        const snapshot = await db
            .collection("votes")
            .get();

        return snapshot.docs.map(doc => doc.data());

    }

    catch (error) {

        console.error(error);

        return [];

    }

}

function watchVotes(callback) {

    return db
        .collection("votes")
        .onSnapshot(snapshot => {

            const votes = snapshot.docs.map(doc => doc.data());

            callback(votes);

        }, error => {

            console.error(error);

        });

}