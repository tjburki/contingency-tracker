export const updatePropertyInArray = (array, id, prop, value) => {
    return array.map(a => id == a.id ? {...a, [prop]: value} : {...a});
};