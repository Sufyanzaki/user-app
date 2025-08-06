import { faker } from "@faker-js/faker";

function generateMockUsers(count = 8) {
    return Array.from({ length: count }, () => ({
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: faker.helpers.arrayElement(["admin", "user", "moderator"]),
        status: faker.helpers.arrayElement(["active", "banned", "pending"]),
        creation: faker.date.recent({ days: 30 }).toISOString(),
    }));
}

export const users = generateMockUsers();
