import os

CHUNK_FOLDER = "chunks"

os.makedirs(CHUNK_FOLDER, exist_ok=True)


def save_chunks(filename, chunks):

    base_name = os.path.splitext(filename)[0]

    saved_files = []

    for index, chunk in enumerate(chunks, start=1):

        chunk_file = os.path.join(
            CHUNK_FOLDER,
            f"{base_name}_chunk_{index}.txt"
        )

        with open(chunk_file, "w", encoding="utf-8") as file:
            file.write(chunk)

        saved_files.append(chunk_file)

    return saved_files