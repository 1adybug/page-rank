import { Decimal } from "decimal.js"

type Relationships = Record<string, string[]>

const incomings: Relationships = {
    A: ["B"],
    B: ["A", "C", "D"],
    C: [],
    D: ["A"],
}

const nodes = Object.keys(incomings)

const outgoings: Relationships = Object.fromEntries(nodes.map(node => [node, nodes.filter(n => incomings[n].includes(node))]))

const initialRank = new Decimal(1)
const d = new Decimal(0.85)
const tolerance = new Decimal(0.0001)

let ranks = Object.fromEntries(nodes.map(node => [node, initialRank]))

while (true) {
    const newRanks = Object.fromEntries(
        nodes.map(node => [
            node,
            initialRank
                .minus(d)
                .plus(d.times(incomings[node].reduce((acc, incoming) => acc.plus(ranks[incoming].div(outgoings[incoming].length)), new Decimal(0)))),
        ]),
    )

    if (
        nodes
            .reduce((acc, node) => acc.plus(newRanks[node].minus(ranks[node]).abs()), new Decimal(0))
            .div(nodes.length)
            .lessThan(tolerance)
    ) {
        ranks = newRanks
        break
    }
    ranks = newRanks
}

console.log(ranks)
