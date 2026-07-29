# Function to calculate Manhattan distance: |x1 - x2| + |y1 - y2|
def manhattan_distance(p1, p2):
    return abs(p1[0] - p2[0]) + abs(p1[1] - p2[1])


# Data points
points = {
    "x1": (2, 6),
    "x2": (3, 4),
    "x3": (3, 8),
    "x4": (4, 7),
    "x5": (6, 2),
    "x6": (6, 4),
    "x7": (7, 3),
    "x8": (7, 4),
    "x9": (8, 5),
    "x10": (7, 6),
}

# Centroid coordinates
C1 = (3, 4)
C2 = (7, 4)
C3 = (7, 3)

# Variables to keep track of total costs
total_cost_1 = 0  # for C1 vs C2
total_cost_2 = 0  # for C1 vs C3

print("-" * 60)
print("""C1 = (3, 4) | C2 = (7, 4) | C3 = (7, 3) """)
print("-" * 60)

print("Point| (x,y)  | Setup 1 (C1, C2) | Setup 2 (C1, C3) | Cluster Grouping")
print("-" * 60)

for point_id, point in points.items():
    # 1. Calculate distances to all centroids
    d_c1 = manhattan_distance(point, C1)
    d_c2 = manhattan_distance(point, C2)
    d_c3 = manhattan_distance(point, C3)

    # 2. Assign cluster for Setup 1 (C1 vs C2)
    if d_c1 <= d_c2:
        cluster1 = "C1"
        total_cost_1 += d_c1
    else:
        cluster1 = "C2"
        total_cost_1 += d_c2

    # 3. Assign cluster for Setup 2 (C1 vs C3)
    if d_c1 <= d_c3:
        cluster2 = "C1"
        total_cost_2 += d_c1
    else:
        cluster2 = "C3"
        total_cost_2 += d_c3

    # 4. Print results line by line
    print(f"{point_id:4} | {point} | {cluster1:16} | {cluster2:16} | {cluster1}, {cluster2}")

print("-" * 60)
print(f"Total Cost for (C1, C2): {total_cost_1}")
print(f"Total Cost for (C1, C3): {total_cost_2}")