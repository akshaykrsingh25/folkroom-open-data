# Wikidata External Identifier Property Proposal — Folkroom Tradition ID

Ready-to-submit specification for proposing a dedicated external identifier property on [`Wikidata:Property proposal/Authority control`](https://www.wikidata.org/wiki/Wikidata:Property_proposal/Authority_control) linking intangible cultural heritage traditions, folk arts, acoustic traditions, and endangered crafts on Wikidata directly to their primary-source dossiers, IIIF Presentation 3.0 museum manifests, and OAI-PMH 2.0 archival records on **[folkroom.org](https://folkroom.org)** (Wikidata [`Q142154447`](https://www.wikidata.org/wiki/Q142154447)).

> **Community Etiquette Note:** Per Wikidata policy, property proposals are submitted and discussed manually by human editors on `Wikidata:Property proposal/Authority control`. Never use automated scripts to post proposals.

---

## Property Summary

| Field                           | Value                                                                                                                                                                                                                                                |
| :------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Proposed English Label**      | `Folkroom tradition ID`                                                                                                                                                                                                                              |
| **Description (en)**            | identifier for a living cultural tradition, performing art, craft, textile, culinary, or oral heritage dossier in the Folkroom open archive (`folkroom.org`)                                                                                         |
| **Also known as (aliases)**     | `Folkroom art form ID`, `folkroom.org slug`, `Folkroom ID`                                                                                                                                                                                           |
| **Data type**                   | External identifier (`external-id`)                                                                                                                                                                                                                  |
| **Applicable domain**           | Intangible cultural heritage (`Q84036549`), folk art (`Q207694`), music genre (`Q188451`), folk dance (`Q201022`), traditional craft (`Q1207505`), textile art (`Q2573500`), culinary tradition                                                      |
| **Source organization item**    | [`Q142154447`](https://www.wikidata.org/wiki/Q142154447) (_folkroom — The Public Archive of Living Traditions_)                                                                                                                                      |
| **Formatter URL (`P1630`)**     | `https://folkroom.org/art-forms/$1`                                                                                                                                                                                                                  |
| **IIIF Manifest Formatter URL** | `https://folkroom.org/api/iiif/$1/manifest.json`                                                                                                                                                                                                     |
| **OAI-PMH 2.0 Record URL**      | `https://folkroom.org/api/oai?verb=GetRecord&metadataPrefix=oai_dc&identifier=oai:folkroom.org:art-forms/$1`                                                                                                                                         |
| **Format regex (`P1793`)**      | `^[a-z0-9]+(?:-[a-z0-9]+)*$`                                                                                                                                                                                                                         |
| **Number of IDs in archive**    | `13,440+` published living cultural tradition dossiers (`120` flagship records with 100% curated QID cross-walks in [`wikidata-quickstatements.v1.tsv`](../wikidata-quickstatements.v1.tsv))                                                         |
| **License**                     | `CC BY-SA 4.0` (Zenodo Concept DOI: [`10.5281/zenodo.24751325`](https://doi.org/10.5281/zenodo.24751325) · Kaggle DataCite DOI: [`10.34740/kaggle/dsv/23310401`](https://www.kaggle.com/datasets/folkroom/folkroom-living-cultural-traditions-v1-0)) |
| **Mix'n'match / Harvesting**    | Full catalog exposed via **OAI-PMH 2.0** (`https://folkroom.org/api/oai?verb=ListRecords&metadataPrefix=oai_dc`) and live CSV/Parquet/Croissant 1.0 (`https://folkroom.org/api/v1/export?format=csv`)                                                |

---

## Verified Cross-Continent Examples

| Wikidata Item                                      | Tradition                                      | Folkroom ID (`$1`) | Canonical Dossier                                   | IIIF 3.0 Manifest                                                 |
| :------------------------------------------------- | :--------------------------------------------- | :----------------- | :-------------------------------------------------- | :---------------------------------------------------------------- |
| [`Q482981`](https://www.wikidata.org/wiki/Q482981) | Pansori Epic Solo Chant (South Korea)          | `pansori`          | [Dossier](https://folkroom.org/art-forms/pansori)   | [IIIF 3.0](https://folkroom.org/api/iiif/pansori/manifest.json)   |
| [`Q839500`](https://www.wikidata.org/wiki/Q839500) | Kathakali (India)                              | `kathakali`        | [Dossier](https://folkroom.org/art-forms/kathakali) | [IIIF 3.0](https://folkroom.org/api/iiif/kathakali/manifest.json) |
| [`Q9764`](https://www.wikidata.org/wiki/Q9764)     | Flamenco (Spain)                               | `flamenco`         | [Dossier](https://folkroom.org/art-forms/flamenco)  | [IIIF 3.0](https://folkroom.org/api/iiif/flamenco/manifest.json)  |
| [`Q185676`](https://www.wikidata.org/wiki/Q185676) | Fado Urban Popular Song (Portugal)             | `fado`             | [Dossier](https://folkroom.org/art-forms/fado)      | [IIIF 3.0](https://folkroom.org/api/iiif/fado/manifest.json)      |
| [`Q194492`](https://www.wikidata.org/wiki/Q194492) | Javanese Gamelan (Indonesia)                   | `gamelan`          | [Dossier](https://folkroom.org/art-forms/gamelan)   | [IIIF 3.0](https://folkroom.org/api/iiif/gamelan/manifest.json)   |
| [`Q226887`](https://www.wikidata.org/wiki/Q226887) | Noh Theatre (Japan)                            | `noh`              | [Dossier](https://folkroom.org/art-forms/noh)       | [IIIF 3.0](https://folkroom.org/api/iiif/noh/manifest.json)       |
| [`Q464129`](https://www.wikidata.org/wiki/Q464129) | Mariachi String Music, Song & Trumpet (Mexico) | `mariachi`         | [Dossier](https://folkroom.org/art-forms/mariachi)  | [IIIF 3.0](https://folkroom.org/api/iiif/mariachi/manifest.json)  |
| [`Q159452`](https://www.wikidata.org/wiki/Q159452) | Capoeira (Brazil)                              | `capoeira`         | [Dossier](https://folkroom.org/art-forms/capoeira)  | [IIIF 3.0](https://folkroom.org/api/iiif/capoeira/manifest.json)  |

---

## Ready-to-Paste MediaWiki Wikitext

Copy and paste the block below when opening a new subsection on [`Wikidata:Property proposal/Authority control`](https://www.wikidata.org/wiki/Wikidata:Property_proposal/Authority_control):

```mediawiki
=== {{TranslateThis | anchor = en | en = Folkroom tradition ID }} ===
{{Property proposal
|status               =
|description          = {{TranslateThis
 | en = identifier for a living cultural tradition, performing art, craft, or intangible cultural heritage dossier in the Folkroom open archive (folkroom.org)
}}
|subject item         = {{Q|142154447}}
|infobox parameter    =
|datatype             = external-id
|domain               = {{Q|84036549}}, {{Q|207694}}, {{Q|188451}}, {{Q|201022}}, {{Q|1207505}}
|allowed values       = <code>^[a-z0-9]+(?:-[a-z0-9]+)*$</code>
|allowed units        =
|source               = https://folkroom.org/data (Zenodo DOI: https://doi.org/10.5281/zenodo.24751325 · OAI-PMH 2.0: https://folkroom.org/api/oai?verb=Identify)
|example 1            = {{Q|482981}} → pansori
|example 2            = {{Q|839500}} → kathakali
|example 3            = {{Q|9764}} → flamenco
|example 4            = {{Q|185676}} → fado
|example 5            = {{Q|226887}} → noh
|formatter URL        = https://folkroom.org/art-forms/$1
|third-party formatter URL = https://folkroom.org/api/iiif/$1/manifest.json
|number of ids        = 13,440+
|expected completeness = {{Q|21873886}}
|mix'n'match          = Ready via OAI-PMH 2.0 (https://folkroom.org/api/oai?verb=ListRecords&metadataPrefix=oai_dc) and CSV/Parquet export
|planned use          = Bidirectional authority control linking Wikidata intangible cultural heritage items to source-cited ethnographic dossiers, IUCN-modeled transmission vitality assessments, IIIF Presentation 3.0 museum manifests, and OAI-PMH 2.0 metadata records under CC BY-SA 4.0.
|subpage              = Folkroom tradition ID
|topic                = authority control
}}

==== Motivation ====
* '''folkroom''' ({{Q|142154447}}, https://folkroom.org) is an open-access (CC BY-SA 4.0) global reference archive documenting 13,440+ living cultural traditions across 6 continents and 15 language editions with primary bibliographic citations, native-script endonyms, WGS84 coordinates, UNESCO ICH cross-references, and IUCN-modeled intergenerational transmission vitality tiers.
* Every identifier resolves deterministically to three open standards:
** Human & Schema.org HTML dossier: <code>https://folkroom.org/art-forms/$1</code>
** Museum '''IIIF Presentation 3.0''' manifest: <code>https://folkroom.org/api/iiif/$1/manifest.json</code>
** Library '''OAI-PMH 2.0''' Dublin Core record: <code>https://folkroom.org/api/oai?verb=GetRecord&metadataPrefix=oai_dc&identifier=oai:folkroom.org:art-forms/$1</code>
* Dataset snapshots are permanently archived with CERN Zenodo DOI [https://doi.org/10.5281/zenodo.24751325 10.5281/zenodo.24751325], Kaggle DataCite DOI <code>10.34740/kaggle/dsv/23310401</code>, Hugging Face Hub (<code>folkroom/living-traditions-v1</code>), and Software Heritage. ~~~~
```
