/**
 * Représente un matériel disponible à la location.
 *
 * Cette classe doit regrouper les informations commerciales et de stock d’un
 * article loué par Eventia Location. Elle porte aussi les règles permettant
 * de vérifier la cohérence d’un matériel et de déterminer si une quantité
 * demandée peut être réservée.
 *
 * Travail demandé :
 * - déduire les données nécessaires à partir du dialogue et des contrats REST;
 * - convertir les valeurs numériques lorsque cela est nécessaire;
 * - vérifier la validité générale d’un matériel;
 * - vérifier si le stock permet une réservation donnée.
 *
 * Ne placez ici aucune logique MongoDB, Express ou Axios.
 */
export default class Equipment {
  constructor({
    id = null,
    name,
    category,
    dailyPrice,
    availableQuantity
  }) {
    this.id = id;
    this.name = typeof name === "string" ? name.trim() : "";
    this.category = typeof category === "string" ? category.trim() : "";
    this.dailyPrice = Number(dailyPrice);
    this.availableQuantity = Number(availableQuantity);
  }

  isValid() {
    return (
      this.name.length > 0 &&
      this.category.length > 0 &&
      Number.isFinite(this.dailyPrice) &&
      this.dailyPrice >= 0 &&
      Number.isInteger(this.availableQuantity) &&
      this.availableQuantity >= 0
    );
  }

  canReserve(quantity) {
    const requestedQuantity = Number(quantity);

    return (
      Number.isInteger(requestedQuantity) &&
      requestedQuantity >= 1 &&
      requestedQuantity <= this.availableQuantity
    );
  }
}