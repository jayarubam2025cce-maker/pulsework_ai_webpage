
function isValidUser(user) {
    return user.name !== "" &&
           user.email.includes("@");
}

function findUserById(userList, id) {
    return userList.find(
        user => user.id === Number(id)
    ) || null;
}

describe('User Utility Functions', () => {

    test('Should return true for valid user', () => {
        const result = isValidUser({
            name: 'Jayaruba',
            email: 'jayaruba@gmail.com'
        });

        expect(result).toBe(true);
    });

    test('Should return false for missing user name', () => {
        const result = isValidUser({
            name: '',
            email: 'invalid@gmail.com'
        });

        expect(result).toBe(false);
    });

    test('Should find user by ID', () => {
        const users = [
            { id: 1, name: 'Jayaruba' },
            { id: 2, name: 'Haritha' }
        ];

        const result = findUserById(users, 1);

        expect(result.name).toBe('Jayaruba');
    });

});
