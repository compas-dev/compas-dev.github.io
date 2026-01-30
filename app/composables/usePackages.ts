export const usePackages = () => {
  return useAsyncData("packages", () => queryCollection("packages").all());
};

export const usePackage = (name: string) => {
  return useAsyncData(`package-${name}`, () => {
    return queryCollection("packages").where("title", "=", name).first();
  });
};

export const useFrameworkPackages = () => {
  return useAsyncData("framework-packages", async () => {
    const { data: packages } = await usePackages();
    return packages.value?.filter((pkg) => pkg.type == "framework");
  });
};

export const useExtensionPackages = () => {
  return useAsyncData("extension-packages", async () => {
    const { data: packages } = await usePackages();
    return packages.value?.filter((pkg) => pkg.type == "extension");
  });
};
