import {useStaticQuery, graphql} from 'gatsby'

function useSiteMetadata() {
  const data = useStaticQuery(graphql`
    {
      site {
        siteMetadata {
          title
          shortName
          description
          lang
          imageUrl
          repositoryUrl
        }
      }
    }
  `)
  return data.site.siteMetadata
}

export default useSiteMetadata

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=use-site-metadata.js
