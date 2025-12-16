import { v4 as uuidv4 } from 'uuid';

let musicLibrary = [];

const findAll = () => {
    return musicLibrary;
};

const findById = (id) => {
    return musicLibrary.find(music => music.id === id);
};

const create = (data) => {
    const newMusic = {
        id: uuidv4(),
        title: data.title,
        artist: data.artist,
        album: data.album,
        year: data.year
    };
    musicLibrary.push(newMusic);
    return newMusic;
};

const update = (id, data) => {
    const index = musicLibrary.findIndex(music => music.id === id);
    if (index !== -1) {
        musicLibrary[index] = { ...musicLibrary[index], ...data };
        return musicLibrary[index];
    }
    return null;
};

const remove = (id) => {
    const index = musicLibrary.findIndex(music => music.id === id);
    if (index !== -1) {
        const deletedMusic = musicLibrary[index];
        musicLibrary.splice(index, 1);
        return deletedMusic;
    }
    return null;
};

export default {
    findAll,
    findById,
    create,
    update,
    remove
};