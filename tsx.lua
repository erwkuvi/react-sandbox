local utils = require("new-file-template.utils")

local function tsx_template(relative_path, filename)
  local component_name = vim.split(filename, "%.")[1]
  return string.format([[
import React from 'react';

interface %sProps {
  // Define your props here
}

const %s: React.FC<%sProps> = (props) => {
  return (
    <div>
      {/* Your component implementation */}
    </div>
  );
};

export default %s;
]], component_name, component_name, component_name, component_name)
end

--- @param opts table
---   A table containing the following fields:
---   - `full_path` (string): The full path of the new file, e.g., "lua/new-file-template/templates/init.lua".
---   - `relative_path` (string): The relative path of the new file, e.g., "lua/new-file-template/templates/init.lua".
---   - `filename` (string): The filename of the new file, e.g., "init.lua".
return function(opts)
  local template = {
    { pattern = "%.tsx%", content = tsx_template },
    { pattern = ".*", content = base_template },
  }

	return utils.find_entry(template, opts)
end
