import axios from "axios";

const mockLinks = [
  { id: 1, userId: 'soldier123', name: 'Cybersecurity Guide', description: 'Learn cybersecurity basics', url: 'https://example.com/cyber' },
  { id: 2, userId: 'soldier123', name: 'Training Manual', description: 'Military training', url: 'https://example.com/training' },
  { id: 3, userId: 'user456', name: 'Other Resource', description: 'Not for soldier123', url: 'https://example.com/other' },
]

const getRecentLinksByUserId = (userId: string) => {
  return mockLinks.filter(link => link.userId === userId);
}

const saveLinkForUser = (userId: string, linkData: any) => {
  const existingIndex = mockLinks.findIndex(
    link => link.url === linkData.url && link.userId === userId
  );
  
  if (existingIndex !== -1) {
    mockLinks.splice(existingIndex, 1);
    return { success: true, message: 'Link removed', removed: true };
  }
  
  const newLink = { id: mockLinks.length + 1, userId, ...linkData };
  mockLinks.push(newLink);
  return { success: true, message: 'Link saved', removed: false, link: newLink };
}

const searchLinks = (searchQuery: string) => {
  const queryMatches = mockLinks.filter(
    link => 
      link.name.toLowerCase().includes(searchQuery.toLowerCase()));
  
  if (queryMatches.length === 0) {
    return { message: 'No links found', success: false };
  }
  
  return { links: queryMatches, success: true };
}

const getSavedLinksByUserId = (userId: string) => {
  const links = mockLinks.filter(link => link.userId === userId)
  return links
}

const searchExternalAPI = async (searchTerm: string) => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts');

  const filtered = response.data.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.body.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const links = filtered.map(post => ({
    name: post.title,
    description: post.body,
    url: `https://jsonplaceholder.typicode.com/posts/${post.id}`     
  }));

  return links;
}

export { getRecentLinksByUserId, getSavedLinksByUserId, saveLinkForUser, searchLinks, searchExternalAPI };

