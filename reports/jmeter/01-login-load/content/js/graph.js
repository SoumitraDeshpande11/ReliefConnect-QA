/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 74.0, "minX": 0.0, "maxY": 8049.0, "series": [{"data": [[0.0, 74.0], [0.1, 74.0], [0.2, 75.0], [0.3, 75.0], [0.4, 75.0], [0.5, 75.0], [0.6, 75.0], [0.7, 76.0], [0.8, 78.0], [0.9, 83.0], [1.0, 88.0], [1.1, 88.0], [1.2, 88.0], [1.3, 90.0], [1.4, 96.0], [1.5, 98.0], [1.6, 98.0], [1.7, 98.0], [1.8, 101.0], [1.9, 113.0], [2.0, 116.0], [2.1, 132.0], [2.2, 132.0], [2.3, 136.0], [2.4, 136.0], [2.5, 140.0], [2.6, 144.0], [2.7, 144.0], [2.8, 148.0], [2.9, 164.0], [3.0, 176.0], [3.1, 188.0], [3.2, 188.0], [3.3, 192.0], [3.4, 202.0], [3.5, 208.0], [3.6, 232.0], [3.7, 248.0], [3.8, 248.0], [3.9, 256.0], [4.0, 270.0], [4.1, 277.0], [4.2, 283.0], [4.3, 283.0], [4.4, 288.0], [4.5, 291.0], [4.6, 316.0], [4.7, 399.0], [4.8, 399.0], [4.9, 412.0], [5.0, 443.0], [5.1, 452.0], [5.2, 459.0], [5.3, 459.0], [5.4, 464.0], [5.5, 468.0], [5.6, 492.0], [5.7, 511.0], [5.8, 513.0], [5.9, 513.0], [6.0, 518.0], [6.1, 538.0], [6.2, 539.0], [6.3, 542.0], [6.4, 542.0], [6.5, 546.0], [6.6, 563.0], [6.7, 590.0], [6.8, 604.0], [6.9, 604.0], [7.0, 617.0], [7.1, 634.0], [7.2, 646.0], [7.3, 650.0], [7.4, 658.0], [7.5, 658.0], [7.6, 665.0], [7.7, 687.0], [7.8, 704.0], [7.9, 716.0], [8.0, 716.0], [8.1, 720.0], [8.2, 739.0], [8.3, 747.0], [8.4, 759.0], [8.5, 759.0], [8.6, 763.0], [8.7, 780.0], [8.8, 782.0], [8.9, 796.0], [9.0, 796.0], [9.1, 822.0], [9.2, 835.0], [9.3, 838.0], [9.4, 847.0], [9.5, 855.0], [9.6, 855.0], [9.7, 865.0], [9.8, 867.0], [9.9, 876.0], [10.0, 893.0], [10.1, 893.0], [10.2, 899.0], [10.3, 901.0], [10.4, 916.0], [10.5, 944.0], [10.6, 944.0], [10.7, 951.0], [10.8, 952.0], [10.9, 954.0], [11.0, 966.0], [11.1, 998.0], [11.2, 998.0], [11.3, 1006.0], [11.4, 1007.0], [11.5, 1009.0], [11.6, 1055.0], [11.7, 1055.0], [11.8, 1078.0], [11.9, 1101.0], [12.0, 1107.0], [12.1, 1120.0], [12.2, 1120.0], [12.3, 1128.0], [12.4, 1135.0], [12.5, 1135.0], [12.6, 1152.0], [12.7, 1152.0], [12.8, 1171.0], [12.9, 1196.0], [13.0, 1196.0], [13.1, 1221.0], [13.2, 1248.0], [13.3, 1248.0], [13.4, 1250.0], [13.5, 1269.0], [13.6, 1285.0], [13.7, 1287.0], [13.8, 1287.0], [13.9, 1288.0], [14.0, 1296.0], [14.1, 1320.0], [14.2, 1331.0], [14.3, 1331.0], [14.4, 1335.0], [14.5, 1338.0], [14.6, 1343.0], [14.7, 1360.0], [14.8, 1375.0], [14.9, 1375.0], [15.0, 1384.0], [15.1, 1392.0], [15.2, 1396.0], [15.3, 1412.0], [15.4, 1412.0], [15.5, 1415.0], [15.6, 1421.0], [15.7, 1428.0], [15.8, 1430.0], [15.9, 1430.0], [16.0, 1432.0], [16.1, 1444.0], [16.2, 1445.0], [16.3, 1464.0], [16.4, 1468.0], [16.5, 1468.0], [16.6, 1471.0], [16.7, 1480.0], [16.8, 1480.0], [16.9, 1481.0], [17.0, 1481.0], [17.1, 1487.0], [17.2, 1490.0], [17.3, 1491.0], [17.4, 1512.0], [17.5, 1512.0], [17.6, 1516.0], [17.7, 1519.0], [17.8, 1531.0], [17.9, 1538.0], [18.0, 1538.0], [18.1, 1541.0], [18.2, 1543.0], [18.3, 1555.0], [18.4, 1557.0], [18.5, 1570.0], [18.6, 1570.0], [18.7, 1572.0], [18.8, 1576.0], [18.9, 1583.0], [19.0, 1585.0], [19.1, 1585.0], [19.2, 1588.0], [19.3, 1591.0], [19.4, 1595.0], [19.5, 1596.0], [19.6, 1596.0], [19.7, 1597.0], [19.8, 1597.0], [19.9, 1599.0], [20.0, 1600.0], [20.1, 1607.0], [20.2, 1607.0], [20.3, 1610.0], [20.4, 1615.0], [20.5, 1621.0], [20.6, 1626.0], [20.7, 1626.0], [20.8, 1628.0], [20.9, 1629.0], [21.0, 1631.0], [21.1, 1634.0], [21.2, 1634.0], [21.3, 1634.0], [21.4, 1636.0], [21.5, 1638.0], [21.6, 1639.0], [21.7, 1639.0], [21.8, 1642.0], [21.9, 1647.0], [22.0, 1655.0], [22.1, 1656.0], [22.2, 1659.0], [22.3, 1659.0], [22.4, 1660.0], [22.5, 1660.0], [22.6, 1662.0], [22.7, 1672.0], [22.8, 1672.0], [22.9, 1672.0], [23.0, 1674.0], [23.1, 1675.0], [23.2, 1675.0], [23.3, 1675.0], [23.4, 1677.0], [23.5, 1678.0], [23.6, 1678.0], [23.7, 1679.0], [23.8, 1683.0], [23.9, 1683.0], [24.0, 1683.0], [24.1, 1683.0], [24.2, 1685.0], [24.3, 1686.0], [24.4, 1686.0], [24.5, 1693.0], [24.6, 1693.0], [24.7, 1694.0], [24.8, 1697.0], [24.9, 1697.0], [25.0, 1703.0], [25.1, 1704.0], [25.2, 1705.0], [25.3, 1709.0], [25.4, 1709.0], [25.5, 1709.0], [25.6, 1709.0], [25.7, 1711.0], [25.8, 1711.0], [25.9, 1713.0], [26.0, 1713.0], [26.1, 1713.0], [26.2, 1715.0], [26.3, 1715.0], [26.4, 1718.0], [26.5, 1718.0], [26.6, 1719.0], [26.7, 1731.0], [26.8, 1731.0], [26.9, 1731.0], [27.0, 1731.0], [27.1, 1736.0], [27.2, 1738.0], [27.3, 1738.0], [27.4, 1740.0], [27.5, 1740.0], [27.6, 1740.0], [27.7, 1742.0], [27.8, 1744.0], [27.9, 1744.0], [28.0, 1747.0], [28.1, 1747.0], [28.2, 1747.0], [28.3, 1748.0], [28.4, 1748.0], [28.5, 1749.0], [28.6, 1749.0], [28.7, 1751.0], [28.8, 1752.0], [28.9, 1752.0], [29.0, 1754.0], [29.1, 1755.0], [29.2, 1755.0], [29.3, 1755.0], [29.4, 1755.0], [29.5, 1756.0], [29.6, 1758.0], [29.7, 1758.0], [29.8, 1760.0], [29.9, 1764.0], [30.0, 1768.0], [30.1, 1769.0], [30.2, 1769.0], [30.3, 1770.0], [30.4, 1772.0], [30.5, 1773.0], [30.6, 1774.0], [30.7, 1774.0], [30.8, 1776.0], [30.9, 1777.0], [31.0, 1778.0], [31.1, 1778.0], [31.2, 1782.0], [31.3, 1782.0], [31.4, 1786.0], [31.5, 1788.0], [31.6, 1796.0], [31.7, 1798.0], [31.8, 1798.0], [31.9, 1798.0], [32.0, 1799.0], [32.1, 1799.0], [32.2, 1800.0], [32.3, 1800.0], [32.4, 1800.0], [32.5, 1801.0], [32.6, 1801.0], [32.7, 1802.0], [32.8, 1803.0], [32.9, 1803.0], [33.0, 1804.0], [33.1, 1805.0], [33.2, 1806.0], [33.3, 1808.0], [33.4, 1808.0], [33.5, 1808.0], [33.6, 1810.0], [33.7, 1813.0], [33.8, 1813.0], [33.9, 1813.0], [34.0, 1814.0], [34.1, 1814.0], [34.2, 1814.0], [34.3, 1819.0], [34.4, 1819.0], [34.5, 1820.0], [34.6, 1820.0], [34.7, 1822.0], [34.8, 1822.0], [34.9, 1824.0], [35.0, 1824.0], [35.1, 1825.0], [35.2, 1825.0], [35.3, 1826.0], [35.4, 1828.0], [35.5, 1828.0], [35.6, 1828.0], [35.7, 1832.0], [35.8, 1833.0], [35.9, 1834.0], [36.0, 1834.0], [36.1, 1835.0], [36.2, 1836.0], [36.3, 1837.0], [36.4, 1839.0], [36.5, 1841.0], [36.6, 1841.0], [36.7, 1844.0], [36.8, 1845.0], [36.9, 1845.0], [37.0, 1846.0], [37.1, 1846.0], [37.2, 1847.0], [37.3, 1848.0], [37.4, 1849.0], [37.5, 1853.0], [37.6, 1853.0], [37.7, 1854.0], [37.8, 1856.0], [37.9, 1856.0], [38.0, 1859.0], [38.1, 1859.0], [38.2, 1862.0], [38.3, 1863.0], [38.4, 1863.0], [38.5, 1864.0], [38.6, 1864.0], [38.7, 1864.0], [38.8, 1865.0], [38.9, 1868.0], [39.0, 1869.0], [39.1, 1870.0], [39.2, 1870.0], [39.3, 1872.0], [39.4, 1874.0], [39.5, 1874.0], [39.6, 1876.0], [39.7, 1876.0], [39.8, 1876.0], [39.9, 1877.0], [40.0, 1878.0], [40.1, 1879.0], [40.2, 1883.0], [40.3, 1883.0], [40.4, 1883.0], [40.5, 1884.0], [40.6, 1885.0], [40.7, 1886.0], [40.8, 1886.0], [40.9, 1888.0], [41.0, 1890.0], [41.1, 1891.0], [41.2, 1892.0], [41.3, 1892.0], [41.4, 1892.0], [41.5, 1892.0], [41.6, 1893.0], [41.7, 1893.0], [41.8, 1893.0], [41.9, 1895.0], [42.0, 1896.0], [42.1, 1897.0], [42.2, 1899.0], [42.3, 1901.0], [42.4, 1901.0], [42.5, 1902.0], [42.6, 1903.0], [42.7, 1904.0], [42.8, 1904.0], [42.9, 1904.0], [43.0, 1908.0], [43.1, 1911.0], [43.2, 1913.0], [43.3, 1914.0], [43.4, 1914.0], [43.5, 1915.0], [43.6, 1917.0], [43.7, 1917.0], [43.8, 1919.0], [43.9, 1919.0], [44.0, 1919.0], [44.1, 1920.0], [44.2, 1921.0], [44.3, 1923.0], [44.4, 1924.0], [44.5, 1924.0], [44.6, 1925.0], [44.7, 1925.0], [44.8, 1925.0], [44.9, 1926.0], [45.0, 1926.0], [45.1, 1926.0], [45.2, 1928.0], [45.3, 1929.0], [45.4, 1930.0], [45.5, 1932.0], [45.6, 1932.0], [45.7, 1934.0], [45.8, 1934.0], [45.9, 1935.0], [46.0, 1937.0], [46.1, 1937.0], [46.2, 1937.0], [46.3, 1941.0], [46.4, 1942.0], [46.5, 1944.0], [46.6, 1944.0], [46.7, 1945.0], [46.8, 1945.0], [46.9, 1947.0], [47.0, 1947.0], [47.1, 1947.0], [47.2, 1947.0], [47.3, 1948.0], [47.4, 1950.0], [47.5, 1950.0], [47.6, 1950.0], [47.7, 1950.0], [47.8, 1952.0], [47.9, 1953.0], [48.0, 1953.0], [48.1, 1954.0], [48.2, 1954.0], [48.3, 1954.0], [48.4, 1955.0], [48.5, 1955.0], [48.6, 1956.0], [48.7, 1956.0], [48.8, 1956.0], [48.9, 1957.0], [49.0, 1958.0], [49.1, 1958.0], [49.2, 1959.0], [49.3, 1959.0], [49.4, 1960.0], [49.5, 1962.0], [49.6, 1963.0], [49.7, 1964.0], [49.8, 1964.0], [49.9, 1964.0], [50.0, 1970.0], [50.1, 1970.0], [50.2, 1971.0], [50.3, 1971.0], [50.4, 1971.0], [50.5, 1971.0], [50.6, 1974.0], [50.7, 1974.0], [50.8, 1974.0], [50.9, 1974.0], [51.0, 1975.0], [51.1, 1975.0], [51.2, 1976.0], [51.3, 1977.0], [51.4, 1977.0], [51.5, 1977.0], [51.6, 1978.0], [51.7, 1983.0], [51.8, 1988.0], [51.9, 1988.0], [52.0, 1988.0], [52.1, 1989.0], [52.2, 1991.0], [52.3, 1993.0], [52.4, 1993.0], [52.5, 1996.0], [52.6, 1996.0], [52.7, 1998.0], [52.8, 1998.0], [52.9, 2001.0], [53.0, 2001.0], [53.1, 2001.0], [53.2, 2003.0], [53.3, 2004.0], [53.4, 2006.0], [53.5, 2006.0], [53.6, 2007.0], [53.7, 2009.0], [53.8, 2010.0], [53.9, 2013.0], [54.0, 2013.0], [54.1, 2014.0], [54.2, 2015.0], [54.3, 2015.0], [54.4, 2018.0], [54.5, 2018.0], [54.6, 2019.0], [54.7, 2019.0], [54.8, 2020.0], [54.9, 2021.0], [55.0, 2022.0], [55.1, 2022.0], [55.2, 2023.0], [55.3, 2024.0], [55.4, 2025.0], [55.5, 2027.0], [55.6, 2027.0], [55.7, 2027.0], [55.8, 2028.0], [55.9, 2028.0], [56.0, 2031.0], [56.1, 2031.0], [56.2, 2032.0], [56.3, 2034.0], [56.4, 2034.0], [56.5, 2040.0], [56.6, 2041.0], [56.7, 2041.0], [56.8, 2041.0], [56.9, 2042.0], [57.0, 2043.0], [57.1, 2045.0], [57.2, 2045.0], [57.3, 2045.0], [57.4, 2045.0], [57.5, 2046.0], [57.6, 2046.0], [57.7, 2046.0], [57.8, 2048.0], [57.9, 2048.0], [58.0, 2052.0], [58.1, 2052.0], [58.2, 2052.0], [58.3, 2052.0], [58.4, 2052.0], [58.5, 2053.0], [58.6, 2053.0], [58.7, 2053.0], [58.8, 2053.0], [58.9, 2053.0], [59.0, 2053.0], [59.1, 2055.0], [59.2, 2060.0], [59.3, 2060.0], [59.4, 2062.0], [59.5, 2064.0], [59.6, 2064.0], [59.7, 2064.0], [59.8, 2064.0], [59.9, 2065.0], [60.0, 2065.0], [60.1, 2066.0], [60.2, 2066.0], [60.3, 2072.0], [60.4, 2072.0], [60.5, 2075.0], [60.6, 2075.0], [60.7, 2075.0], [60.8, 2077.0], [60.9, 2077.0], [61.0, 2078.0], [61.1, 2078.0], [61.2, 2083.0], [61.3, 2083.0], [61.4, 2083.0], [61.5, 2083.0], [61.6, 2084.0], [61.7, 2086.0], [61.8, 2090.0], [61.9, 2090.0], [62.0, 2090.0], [62.1, 2093.0], [62.2, 2094.0], [62.3, 2095.0], [62.4, 2095.0], [62.5, 2095.0], [62.6, 2095.0], [62.7, 2096.0], [62.8, 2097.0], [62.9, 2097.0], [63.0, 2097.0], [63.1, 2098.0], [63.2, 2099.0], [63.3, 2100.0], [63.4, 2100.0], [63.5, 2100.0], [63.6, 2101.0], [63.7, 2103.0], [63.8, 2104.0], [63.9, 2106.0], [64.0, 2106.0], [64.1, 2106.0], [64.2, 2108.0], [64.3, 2109.0], [64.4, 2110.0], [64.5, 2111.0], [64.6, 2111.0], [64.7, 2112.0], [64.8, 2114.0], [64.9, 2115.0], [65.0, 2116.0], [65.1, 2116.0], [65.2, 2117.0], [65.3, 2118.0], [65.4, 2121.0], [65.5, 2122.0], [65.6, 2123.0], [65.7, 2123.0], [65.8, 2123.0], [65.9, 2124.0], [66.0, 2127.0], [66.1, 2130.0], [66.2, 2130.0], [66.3, 2131.0], [66.4, 2133.0], [66.5, 2133.0], [66.6, 2135.0], [66.7, 2135.0], [66.8, 2136.0], [66.9, 2136.0], [67.0, 2139.0], [67.1, 2139.0], [67.2, 2139.0], [67.3, 2143.0], [67.4, 2147.0], [67.5, 2147.0], [67.6, 2147.0], [67.7, 2152.0], [67.8, 2152.0], [67.9, 2152.0], [68.0, 2153.0], [68.1, 2162.0], [68.2, 2164.0], [68.3, 2164.0], [68.4, 2164.0], [68.5, 2166.0], [68.6, 2167.0], [68.7, 2169.0], [68.8, 2169.0], [68.9, 2169.0], [69.0, 2170.0], [69.1, 2180.0], [69.2, 2180.0], [69.3, 2180.0], [69.4, 2180.0], [69.5, 2181.0], [69.6, 2183.0], [69.7, 2184.0], [69.8, 2189.0], [69.9, 2189.0], [70.0, 2189.0], [70.1, 2191.0], [70.2, 2193.0], [70.3, 2195.0], [70.4, 2195.0], [70.5, 2197.0], [70.6, 2198.0], [70.7, 2198.0], [70.8, 2201.0], [70.9, 2201.0], [71.0, 2203.0], [71.1, 2212.0], [71.2, 2212.0], [71.3, 2213.0], [71.4, 2214.0], [71.5, 2214.0], [71.6, 2214.0], [71.7, 2215.0], [71.8, 2217.0], [71.9, 2219.0], [72.0, 2219.0], [72.1, 2219.0], [72.2, 2220.0], [72.3, 2220.0], [72.4, 2223.0], [72.5, 2223.0], [72.6, 2224.0], [72.7, 2226.0], [72.8, 2226.0], [72.9, 2226.0], [73.0, 2229.0], [73.1, 2229.0], [73.2, 2230.0], [73.3, 2230.0], [73.4, 2233.0], [73.5, 2235.0], [73.6, 2235.0], [73.7, 2235.0], [73.8, 2238.0], [73.9, 2239.0], [74.0, 2239.0], [74.1, 2239.0], [74.2, 2240.0], [74.3, 2240.0], [74.4, 2241.0], [74.5, 2242.0], [74.6, 2244.0], [74.7, 2244.0], [74.8, 2248.0], [74.9, 2254.0], [75.0, 2255.0], [75.1, 2256.0], [75.2, 2256.0], [75.3, 2256.0], [75.4, 2257.0], [75.5, 2257.0], [75.6, 2258.0], [75.7, 2258.0], [75.8, 2258.0], [75.9, 2259.0], [76.0, 2260.0], [76.1, 2265.0], [76.2, 2265.0], [76.3, 2265.0], [76.4, 2268.0], [76.5, 2269.0], [76.6, 2270.0], [76.7, 2271.0], [76.8, 2271.0], [76.9, 2272.0], [77.0, 2273.0], [77.1, 2274.0], [77.2, 2275.0], [77.3, 2275.0], [77.4, 2276.0], [77.5, 2278.0], [77.6, 2279.0], [77.7, 2280.0], [77.8, 2280.0], [77.9, 2284.0], [78.0, 2284.0], [78.1, 2285.0], [78.2, 2298.0], [78.3, 2300.0], [78.4, 2300.0], [78.5, 2301.0], [78.6, 2301.0], [78.7, 2301.0], [78.8, 2302.0], [78.9, 2302.0], [79.0, 2302.0], [79.1, 2306.0], [79.2, 2308.0], [79.3, 2309.0], [79.4, 2309.0], [79.5, 2309.0], [79.6, 2310.0], [79.7, 2312.0], [79.8, 2313.0], [79.9, 2313.0], [80.0, 2318.0], [80.1, 2318.0], [80.2, 2319.0], [80.3, 2320.0], [80.4, 2320.0], [80.5, 2320.0], [80.6, 2321.0], [80.7, 2322.0], [80.8, 2324.0], [80.9, 2324.0], [81.0, 2324.0], [81.1, 2325.0], [81.2, 2325.0], [81.3, 2329.0], [81.4, 2329.0], [81.5, 2329.0], [81.6, 2332.0], [81.7, 2338.0], [81.8, 2340.0], [81.9, 2341.0], [82.0, 2343.0], [82.1, 2343.0], [82.2, 2344.0], [82.3, 2348.0], [82.4, 2349.0], [82.5, 2350.0], [82.6, 2350.0], [82.7, 2350.0], [82.8, 2351.0], [82.9, 2355.0], [83.0, 2355.0], [83.1, 2355.0], [83.2, 2357.0], [83.3, 2362.0], [83.4, 2370.0], [83.5, 2372.0], [83.6, 2372.0], [83.7, 2375.0], [83.8, 2376.0], [83.9, 2378.0], [84.0, 2381.0], [84.1, 2386.0], [84.2, 2386.0], [84.3, 2391.0], [84.4, 2397.0], [84.5, 2398.0], [84.6, 2401.0], [84.7, 2401.0], [84.8, 2407.0], [84.9, 2408.0], [85.0, 2408.0], [85.1, 2412.0], [85.2, 2412.0], [85.3, 2413.0], [85.4, 2414.0], [85.5, 2414.0], [85.6, 2417.0], [85.7, 2417.0], [85.8, 2417.0], [85.9, 2421.0], [86.0, 2423.0], [86.1, 2425.0], [86.2, 2427.0], [86.3, 2427.0], [86.4, 2434.0], [86.5, 2434.0], [86.6, 2435.0], [86.7, 2441.0], [86.8, 2441.0], [86.9, 2441.0], [87.0, 2448.0], [87.1, 2452.0], [87.2, 2453.0], [87.3, 2457.0], [87.4, 2457.0], [87.5, 2466.0], [87.6, 2468.0], [87.7, 2472.0], [87.8, 2476.0], [87.9, 2476.0], [88.0, 2477.0], [88.1, 2478.0], [88.2, 2479.0], [88.3, 2486.0], [88.4, 2486.0], [88.5, 2500.0], [88.6, 2502.0], [88.7, 2504.0], [88.8, 2506.0], [88.9, 2506.0], [89.0, 2508.0], [89.1, 2509.0], [89.2, 2510.0], [89.3, 2511.0], [89.4, 2512.0], [89.5, 2512.0], [89.6, 2523.0], [89.7, 2529.0], [89.8, 2534.0], [89.9, 2538.0], [90.0, 2538.0], [90.1, 2540.0], [90.2, 2540.0], [90.3, 2540.0], [90.4, 2542.0], [90.5, 2542.0], [90.6, 2543.0], [90.7, 2545.0], [90.8, 2548.0], [90.9, 2548.0], [91.0, 2550.0], [91.1, 2550.0], [91.2, 2553.0], [91.3, 2554.0], [91.4, 2560.0], [91.5, 2561.0], [91.6, 2561.0], [91.7, 2562.0], [91.8, 2564.0], [91.9, 2577.0], [92.0, 2578.0], [92.1, 2578.0], [92.2, 2578.0], [92.3, 2579.0], [92.4, 2579.0], [92.5, 2579.0], [92.6, 2579.0], [92.7, 2581.0], [92.8, 2595.0], [92.9, 2597.0], [93.0, 2601.0], [93.1, 2604.0], [93.2, 2604.0], [93.3, 2609.0], [93.4, 2664.0], [93.5, 2666.0], [93.6, 2680.0], [93.7, 2680.0], [93.8, 2691.0], [93.9, 2696.0], [94.0, 2716.0], [94.1, 2718.0], [94.2, 2718.0], [94.3, 2725.0], [94.4, 2741.0], [94.5, 2761.0], [94.6, 2762.0], [94.7, 2768.0], [94.8, 2768.0], [94.9, 2769.0], [95.0, 2777.0], [95.1, 2783.0], [95.2, 2803.0], [95.3, 2803.0], [95.4, 2817.0], [95.5, 2826.0], [95.6, 2827.0], [95.7, 2842.0], [95.8, 2842.0], [95.9, 2852.0], [96.0, 2856.0], [96.1, 2874.0], [96.2, 2878.0], [96.3, 2878.0], [96.4, 2902.0], [96.5, 2903.0], [96.6, 2917.0], [96.7, 2945.0], [96.8, 3005.0], [96.9, 3005.0], [97.0, 3008.0], [97.1, 3011.0], [97.2, 3055.0], [97.3, 3119.0], [97.4, 3119.0], [97.5, 3161.0], [97.6, 3177.0], [97.7, 3209.0], [97.8, 3283.0], [97.9, 3283.0], [98.0, 3317.0], [98.1, 3380.0], [98.2, 3415.0], [98.3, 3502.0], [98.4, 3513.0], [98.5, 3513.0], [98.6, 3673.0], [98.7, 3740.0], [98.8, 3767.0], [98.9, 3835.0], [99.0, 3835.0], [99.1, 4016.0], [99.2, 4748.0], [99.3, 5035.0], [99.4, 6088.0], [99.5, 6088.0], [99.6, 6291.0], [99.7, 7214.0], [99.8, 7678.0], [99.9, 8049.0]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 86.0, "series": [{"data": [[0.0, 14.0], [600.0, 8.0], [700.0, 10.0], [800.0, 10.0], [900.0, 8.0], [1000.0, 5.0], [1100.0, 10.0], [1200.0, 8.0], [1300.0, 10.0], [1400.0, 17.0], [1500.0, 21.0], [100.0, 13.0], [1600.0, 40.0], [1700.0, 59.0], [1800.0, 82.0], [1900.0, 86.0], [2000.0, 84.0], [2100.0, 61.0], [2300.0, 51.0], [2200.0, 61.0], [2400.0, 31.0], [2500.0, 37.0], [2600.0, 8.0], [2800.0, 9.0], [2700.0, 10.0], [2900.0, 4.0], [3000.0, 4.0], [3100.0, 3.0], [200.0, 10.0], [3300.0, 2.0], [3200.0, 2.0], [3400.0, 1.0], [3500.0, 2.0], [3700.0, 2.0], [3600.0, 1.0], [3800.0, 1.0], [4000.0, 1.0], [300.0, 2.0], [4700.0, 1.0], [5000.0, 1.0], [6000.0, 1.0], [6200.0, 1.0], [400.0, 7.0], [7200.0, 1.0], [7600.0, 1.0], [500.0, 9.0], [8000.0, 1.0]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 8000.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 46.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 670.0, "series": [{"data": [[0.0, 46.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 95.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 670.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 29.89583333333333, "minX": 1.79706192E12, "maxY": 47.92005242463961, "series": [{"data": [[1.79706192E12, 47.92005242463961], [1.79706198E12, 29.89583333333333]], "isOverall": false, "label": "Login Load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79706198E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 75.0, "minX": 4.0, "maxY": 2539.9999999999995, "series": [{"data": [[33.0, 546.75], [34.0, 645.3333333333334], [35.0, 493.0], [36.0, 673.2], [38.0, 615.75], [39.0, 1096.142857142857], [41.0, 772.5], [42.0, 1288.1666666666665], [43.0, 2063.3333333333335], [44.0, 801.5], [45.0, 761.0], [47.0, 1143.2], [46.0, 2177.0], [49.0, 881.8333333333333], [48.0, 2539.9999999999995], [50.0, 2089.6839762611285], [4.0, 1890.0], [9.0, 148.0], [11.0, 90.0], [12.0, 613.6666666666667], [13.0, 958.0], [15.0, 98.0], [16.0, 1298.1666666666667], [17.0, 1974.0], [18.0, 621.0], [19.0, 209.33333333333334], [20.0, 1157.5], [21.0, 98.0], [22.0, 1128.0], [23.0, 216.33333333333334], [24.0, 1842.7272727272727], [25.0, 181.66666666666666], [26.0, 88.0], [27.0, 1210.0], [28.0, 75.0], [29.0, 128.0], [30.0, 238.0], [31.0, 450.0]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}, {"data": [[46.85326757090013, 1916.298397040691]], "isOverall": false, "label": "POST /api/auth/login-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 191.75, "minX": 1.79706192E12, "maxY": 7041.966666666666, "series": [{"data": [[1.79706192E12, 7041.966666666666], [1.79706198E12, 442.8833333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79706192E12, 3048.9166666666665], [1.79706198E12, 191.75]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79706198E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 1901.1507208387952, "minX": 1.79706192E12, "maxY": 2157.0833333333344, "series": [{"data": [[1.79706192E12, 1901.1507208387952], [1.79706198E12, 2157.0833333333344]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79706198E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 1901.1140235910873, "minX": 1.79706192E12, "maxY": 2157.062500000001, "series": [{"data": [[1.79706192E12, 1901.1140235910873], [1.79706198E12, 2157.062500000001]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79706198E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79706192E12, "maxY": 0.0799475753604195, "series": [{"data": [[1.79706192E12, 0.0799475753604195], [1.79706198E12, 0.0]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79706198E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 74.0, "minX": 1.79706192E12, "maxY": 8049.0, "series": [{"data": [[1.79706192E12, 8049.0], [1.79706198E12, 3119.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79706192E12, 74.0], [1.79706198E12, 1634.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79706192E12, 2540.0], [1.79706198E12, 2542.0000000000005]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79706192E12, 4279.5200000000095], [1.79706198E12, 3119.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79706192E12, 1958.0], [1.79706198E12, 2089.5]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79706192E12, 2768.8], [1.79706198E12, 2992.8999999999996]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79706198E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 148.0, "minX": 1.0, "maxY": 2265.0, "series": [{"data": [[8.0, 1667.5], [9.0, 969.0], [10.0, 1544.0], [11.0, 1564.0], [12.0, 2053.0], [13.0, 2265.0], [14.0, 1874.0], [15.0, 1481.0], [1.0, 148.0], [16.0, 1921.5], [17.0, 1715.0], [18.0, 2146.0], [19.0, 1937.0], [5.0, 909.5], [21.0, 1996.0], [22.0, 2043.0], [23.0, 2197.0], [24.0, 2104.5], [6.0, 1888.5], [25.0, 2040.0], [7.0, 2083.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 25.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 147.0, "minX": 1.0, "maxY": 2265.0, "series": [{"data": [[8.0, 1667.5], [9.0, 969.0], [10.0, 1544.0], [11.0, 1564.0], [12.0, 2053.0], [13.0, 2265.0], [14.0, 1874.0], [15.0, 1481.0], [1.0, 147.0], [16.0, 1921.5], [17.0, 1715.0], [18.0, 2146.0], [19.0, 1937.0], [5.0, 909.5], [21.0, 1996.0], [22.0, 2043.0], [23.0, 2197.0], [24.0, 2104.5], [6.0, 1888.5], [25.0, 2040.0], [7.0, 2083.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 25.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 0.08333333333333333, "minX": 1.79706192E12, "maxY": 13.433333333333334, "series": [{"data": [[1.79706192E12, 13.433333333333334], [1.79706198E12, 0.08333333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79706198E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.8, "minX": 1.79706192E12, "maxY": 12.716666666666667, "series": [{"data": [[1.79706192E12, 12.716666666666667], [1.79706198E12, 0.8]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79706198E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.8, "minX": 1.79706192E12, "maxY": 12.716666666666667, "series": [{"data": [[1.79706192E12, 12.716666666666667], [1.79706198E12, 0.8]], "isOverall": false, "label": "POST /api/auth/login-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79706198E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.8, "minX": 1.79706192E12, "maxY": 12.716666666666667, "series": [{"data": [[1.79706192E12, 12.716666666666667], [1.79706198E12, 0.8]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79706198E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

