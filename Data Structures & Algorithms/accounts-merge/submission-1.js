
class DSU {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.size = Array.from({ length: n }, () => 1);
    }

    find(node) {
        if (this.parent[node] !== node) {
            this.parent[node] = this.find(this.parent[node]);
        }
        return this.parent[node];
    }

    union(n1, n2) {
        const p1 = this.find(n1);
        const p2 = this.find(n2);

        if (p1 === p2) return false;

        if (this.size[p1] >= this.size[p2]) {
            this.parent[p2] = p1;
            this.size[p1] += this.size[p2];
        } else {
            this.parent[p1] = p2;
            this.size[p2] += this.size[p1];
        }

        return true;
    }
}

class Solution {
    accountsMerge(accounts) {
        const dsu = new DSU(accounts.length);
        const emailToAccountMap = {};

        // 1. Union accounts sharing emails
        for (let accIndex = 0; accIndex < accounts.length; accIndex++) {
            const acc = accounts[accIndex];

            for (let i = 1; i < acc.length; i++) {
                const email = acc[i];

                if (emailToAccountMap[email] !== undefined) {
                    dsu.union(emailToAccountMap[email], accIndex);
                } else {
                    emailToAccountMap[email] = accIndex;
                }
            }
        }

        // 2. Group emails by DSU root
        const emailGroups = {};

        for (const email of Object.keys(emailToAccountMap)) {
            const acctIdx = emailToAccountMap[email];
            const root = dsu.find(acctIdx);

            if (!emailGroups[root]) {
                emailGroups[root] = [];
            }

            emailGroups[root].push(email);
        }

        // 3. Build result
        const res = [];

        for (const acctId of Object.keys(emailGroups)) {
            res.push([
                accounts[acctId][0],
                ...emailGroups[acctId].sort()
            ]);
        }

        return res;
    }
}
