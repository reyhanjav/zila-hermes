# Autoresearch: Iterative Content Ranking Experiments

## What It Is

An automated experimentation loop that tests different ranking algorithms, measures their performance against a target metric, and keeps the best one. Inspired by Karpathy's autoresearch concept (agent edits code, runs experiment, measures result, iterates).

## Use Case

Content curation systems where relevance matters:
- Daily news ranking
- Article recommendation
- Learning resource curation
- Any "pick top N from a large pool" problem

## Architecture

```
fetch_articles() → rank_with_algorithm() → measure_avg_relevance() → log_result()
         ↑                                              ↓
    iterate_algorithms ← compare_results ←
```

## Implementation

### 1. Define Relevance Metric

Score each article on relevance to target topics:

```python
RELEVANT_TOPICS = {
    'claude': 10, 'anthropic': 10, 'claude code': 10,
    'ai agent': 9, 'agentic': 9,
    'llm': 8, 'large language model': 8,
    'prompt engineering': 8,
    'mcp': 8, 'model context protocol': 8,
    # ... etc
}
```

### 2. Create Algorithm Variations

Test different scoring approaches:

**v1: Simple keyword matching**
```python
for topic, weight in topics.items():
    if topic in title_lower:
        score += weight
```

**v2: Position bonus**
```python
idx = title_lower.find(topic)
if idx != -1:
    position_bonus = max(0, 1 - idx / len(title_lower))
    score += weight * (1 + position_bonus)
```

**v3: Multi-topic bonus**
```python
topics_found = 0
for topic, weight in topics.items():
    if topic in title_lower:
        score += weight
        topics_found += 1
if topics_found > 1:
    score *= (1 + 0.2 * topics_found)
```

**v4: Combined (best performer)**
```python
# Position bonus + multi-topic + exact phrase bonus
for topic, weight in topics.items():
    idx = title_lower.find(topic)
    if idx != -1:
        position_bonus = max(0, 1 - idx / len(title_lower))
        score += weight * (1 + position_bonus)
        topics_found += 1

if topics_found > 1:
    score *= (1 + 0.15 * topics_found)

# Exact phrases get extra points
exact_phrases = ['claude code', 'ai agent', 'prompt engineering', 'mcp']
for phrase in exact_phrases:
    if phrase in title_lower:
        score += 5
```

### 3. Measure and Compare

Run all algorithms against same dataset, compare average relevance:

```
v1 | Avg Relevance: 27.00  (simple matching)
v2 | Avg Relevance: 47.00  (position bonus)
v3 | Avg Relevance: 43.20  (multi-topic)
v4 | Avg Relevance: 71.15  (combined)
```

### 4. Update Production Code

Patch the production fetcher to use the winning algorithm:

```python
# In fetch_learning_articles.py
def rank_and_select(articles):
    # Use v4 algorithm (proven best)
    ...
```

### 5. Automate the Loop

```python
# autoresearch.py
for algo in ['v1', 'v2', 'v3', 'v4']:
    run_experiment(algo)
    time.sleep(2)

best = get_best_algorithm()
update_production_fetcher(best)
```

## Key Insights

- **Position matters**: Keywords earlier in title = more relevant
- **Multi-topic signals quality**: Articles covering 2+ target topics score higher
- **Exact phrases > partial matches**: "claude code" > "claude" + "code"
- **Diversity enforcement**: Don't pick all 3 from same source
- **Engagement is secondary**: Relevance weight should dominate (10x) over raw engagement

## Experiment Log Format

```json
[
  {
    "timestamp": "2026-05-10T14:45:00",
    "algorithm": "v4",
    "note": "Testing combined approach",
    "total_articles": 64,
    "top3": [...],
    "avg_relevance": 71.15
  }
]
```

## Pitfalls

- **Testing on different datasets**: Always test all algorithms against SAME articles for fair comparison
- **Overfitting to current day**: News trends change. Re-run experiments weekly
- **Ignoring source diversity**: Top 3 all from HN = boring. Enforce diversity
- **Not logging**: Without logs, you can't compare across sessions
- **Manual algorithm tuning**: Let the loop test combinations, don't guess

## Extension Ideas

- **A/B testing**: Serve v4 to 50% of users, v3 to 50%, measure click-through
- **User feedback loop**: Track which articles users actually click, feed back into scoring
- **Topic drift detection**: If avg relevance drops, re-run experiments
- **Multi-objective**: Optimize for relevance + recency + diversity simultaneously
