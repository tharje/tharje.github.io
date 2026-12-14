// Spooler moved to the spooler-v2 organization (spooler-v2/spooler-v2#214).
// Every old /spooler-v2/... link goes to the same page at the new address.
(function () {
  var NEW = "https://spooler-v2.github.io";
  var p = location.pathname;
  var target = p.indexOf("/spooler-v2") === 0 ? NEW + p + location.search + location.hash
                                              : NEW + "/spooler-v2/";
  location.replace(target);
})();
