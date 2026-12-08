def unique_items(items):
    """
    Remove duplicate document names while
    preserving their original retrieval order.
    """
    seen = set()
    unique = []

    for item in items:
        if item not in seen:
            seen.add(item)
            unique.append(item)

    return unique


def precision_at_k(retrieved, relevant, k):
    retrieved = unique_items(retrieved)
    top = retrieved[:k]

    if not top:
        return 0.0

    return sum(
        1 for x in top
        if x in relevant
    ) / len(top)


def recall_at_k(retrieved, relevant, k):
    retrieved = unique_items(retrieved)
    top = retrieved[:k]

    if not relevant:
        return 0.0

    found = sum(
        1 for x in top
        if x in relevant
    )

    return min(
        found / len(relevant),
        1.0
    )


def reciprocal_rank(retrieved, relevant):
    retrieved = unique_items(retrieved)

    for i, item in enumerate(
        retrieved,
        start=1
    ):
        if item in relevant:
            return 1.0 / i

    return 0.0


def evaluate_retrieval(
    evaluation_cases,
    top_k=5
):
    if not evaluation_cases:
        return {
            "cases": 0,
            "precision_at_k": None,
            "recall_at_k": None,
            "mrr": None
        }

    ps = []
    rs = []
    rr = []

    for case in evaluation_cases:

        retrieved = case.get(
            "retrieved",
            []
        )

        relevant = set(
            case.get(
                "relevant",
                []
            )
        )

        ps.append(
            precision_at_k(
                retrieved,
                relevant,
                top_k
            )
        )

        rs.append(
            recall_at_k(
                retrieved,
                relevant,
                top_k
            )
        )

        rr.append(
            reciprocal_rank(
                retrieved,
                relevant
            )
        )

    return {
        "cases": len(evaluation_cases),
        "k": top_k,
        "precision_at_k": round(
            sum(ps) / len(ps),
            4
        ),
        "recall_at_k": round(
            sum(rs) / len(rs),
            4
        ),
        "mrr": round(
            sum(rr) / len(rr),
            4
        )
    }