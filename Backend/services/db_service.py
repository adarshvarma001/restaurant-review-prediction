from database import get_connection


def save_prediction(review, prediction):

    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        """
        INSERT INTO restaurant_reviews
        (review, prediction)
        VALUES (%s, %s)
        """,
        (review, prediction)
    )

    conn.commit()

    cur.close()
    conn.close()


def get_history():

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT id,
               review,
               prediction,
               created_at
        FROM restaurant_reviews
        ORDER BY created_at DESC
    """)

    rows = cur.fetchall()

    cur.close()
    conn.close()

    return rows


def get_stats():

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT prediction,
               COUNT(*)
        FROM restaurant_reviews
        GROUP BY prediction
    """)

    rows = cur.fetchall()

    cur.close()
    conn.close()

    return rows