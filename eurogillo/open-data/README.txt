EuroGillo: places for drivers, extracted from OpenStreetMap
===========================================================

Source and licence
------------------
Contains information from OpenStreetMap, which is made available under the
Open Database License (ODbL) 1.0.
(c) OpenStreetMap contributors
  https://www.openstreetmap.org/copyright
  https://opendatacommons.org/licenses/odbl/1-0/

This extracted database is a derivative database of OpenStreetMap. It is also
made available under the ODbL 1.0. You may copy, share and adapt it as long as
you credit OpenStreetMap contributors and keep the same licence.

Contents
--------
This text describes the OpenStreetMap data in the EuroGillo app and how it was
made from the original. No data from any other source has been added to it.

Countries: Austria, Belgium, Croatia, Czech Republic, France, Germany,
Hungary, Italy, Netherlands, Poland, Slovenia, Switzerland.
Places: 166,243

  info.json          source, licence, date and list of cells
  <lat>_<lng>.tsv.gz one file per 1 degree cell (south-west corner)

Each file is UTF-8 text, compressed with gzip. One place per line, with six
fields separated by tabs:

  1  latitude  x 100000
  2  longitude x 100000
  3  type
  4  name (empty if none, or longer than 60 characters)
  5  details (see below)
  6  opening hours as written in OpenStreetMap (empty if none, or longer than
     60 characters)

Types
  S  motorway services (highway=services)              5,364
  R  rest area (highway=rest_area)                     9,388
  W  toilets (amenity=toilets)                         106,259
  C  motorhome site (tourism=caravan_site)             10,963
  G  campsite (tourism=camp_site)                      22,258
  P  car park tagged as open to motorhomes or caravans 958
  D  waste water disposal (amenity=sanitary_dump_station) 5,824
  A  water point (amenity=water_point)                 5,229

Details: a letter followed by a number, for example t1f0w2.
Unless noted, 1 = yes and 0 = no. A missing letter means "not known".
  t toilets          f fee              w wheelchair (2 = limited)
  c customers only   b changing table   s shower
  d drinking water   p power supply     u waste water disposal
  a water point      v motorhomes       k caravans
  n number of pitches
  l maximum length in cm                i maximum height in cm
  h maximum stay in hours

How it was made
---------------
1. Downloaded the twelve country files (.osm.pbf) from
   https://download.geofabrik.de/europe/ on 31 December 2026.
2. Kept the nodes, ways and relations that have one of the tags listed above.
   For ways and relations, the centre of the bounding box is used.
3. Left out places with restricted access (only yes, permissive, public,
   customers, designated or no access tag are kept), places whose opening
   hours are "closed" or "off", portable toilets, campsites for groups, scouts
   or backcountry camping, and campsites that do not accept motorhomes or
   caravans.
4. Merged duplicates: places that appear in two country files (same
   OpenStreetMap ID), and places of the same type that are very close together.
   With the same name: under 250 m for service and rest areas, 150 m for
   campsites, 80 m for motorhome sites, 60 m for car parks, 30 m for dump
   stations, 15 m for toilets and water points. If one or both have no name,
   the same limits apply, but never more than 60 m. Places with two different
   names were not merged. The entry with more details was kept.
5. Kept only the six fields above and split the result into 1 degree cells.

OpenStreetMap is edited by volunteers. Places may be missing, closed or
changed. Please check the signs on site.

Made by Vicino Labs for the EuroGillo app.
