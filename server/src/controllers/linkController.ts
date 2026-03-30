import { getRecentLinksByUserId, saveLinkForUser, searchLinks, getSavedLinksByUserId, searchExternalAPI } from '../services/linkService';

const getRecentLinks = (req: any, res: any) => {
  const {userId} = req.params;
  const links = getRecentLinksByUserId(userId);
  res.json({ links });
}

// בלי במילה FUNC הכל =< 
// שיהיה אפשר לעשות Rק/וקדא במקום כל ה ANY
// {} instead of userId in everey possible line

const saveLink = (req: any, res: any) => {
  const userId = req.body.userId;
  const linkData = req.body;
  
  const result = saveLinkForUser(userId, linkData);
  res.json(result);
}

const getQueryResult = (req: any, res: any) {
  const searchQuery = req.query.q;
  const result = searchLinks(searchQuery);
  res.json(result);
}

const getSavedLinks = (req: any, res: any){
  const userId = req.params.userId
  const links = getSavedLinksByUserId(userId)
  res.json({links})
}
const searchExternalLinks = async (req: any, res: any) => {
  const searchQuery = req.query.q;
  
  if (!searchQuery) {
    return res.json({ error: 'Search term required', success: false });
  }
  
  const links = await searchExternalAPI(searchQuery);
  res.json({ links, success: true });
}

export { getQueryResult, getRecentLinks, saveLink, getSavedLinks, searchExternalLinks }