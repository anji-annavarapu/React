const getImageUrl = (imageID: string, size: string ) => { 
  return 'https://i.imgur.com/' + imageID + size+'.jpg';
}

export { getImageUrl };