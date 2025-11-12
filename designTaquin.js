   // Configuration
      const GRID_SIZE = 3;
      const EMPTY_TILE = "_";
      const SOLVED_STATE_FLAT = [1, 2, 3, 4, 5, 6, 7, 8, EMPTY_TILE];
      const SOLVED_STATE_2D = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, EMPTY_TILE],
      ];

      let board = [];
      let isGameRunning = false;

      /**
       * Convertit un tableau 2D en tableau 1D (séquence de nombres).
       * @param {Array<Array<number|string>>} arr - Le tableau 2D du plateau.
       * @returns {Array<number>} Le tableau 1D des tuiles numériques.
       */
      function flattenAndFilter(arr) {
        return arr
          .flat()
          .filter((val) => val !== EMPTY_TILE)
          .map(Number);
      }

      /**
       * Vérifie si le plateau actuel est l'état résolu.
       * @returns {boolean} Vrai si le plateau est résolu.
       */
      function checkWin() {
        const currentFlat = board.flat();
        for (let i = 0; i < SOLVED_STATE_FLAT.length; i++) {
          if (currentFlat[i] !== SOLVED_STATE_FLAT[i]) {
            return false;
          }
        }
        isGameRunning = false;
        showMessage("Félicitations ! Vous avez résolu le Taquin !", "win");
        return true;
      }

      /**
       * Compte le nombre d'inversions dans le tableau 1D.
       * Pour un Taquin 3x3, le nombre d'inversions doit être PAIR pour être solvable.
       * @param {Array<number>} flatTiles - Tableau 1D des tuiles (sans l'espace vide).
       * @returns {number} Le nombre d'inversions.
       */
      function countInversions(flatTiles) {
        let inversions = 0;
        const N = flatTiles.length;
        for (let i = 0; i < N; i++) {
          for (let j = i + 1; j < N; j++) {
            if (flatTiles[i] > flatTiles[j]) {
              inversions++;
            }
          }
        }
        return inversions;
      }

      /**
       * Vérifie si l'état actuel est solvable.
       * @param {Array<Array<number|string>>} currentBoard - Le plateau à vérifier.
       * @returns {boolean} Vrai si le plateau est solvable.
       */
      function isSolvable(currentBoard) {
        const flatTiles = flattenAndFilter(currentBoard);
        const inversions = countInversions(flatTiles);
        // Pour une grille impaire (3x3), le puzzle est solvable si le nombre d'inversions est pair.
        return inversions % 2 === 0;
      }

      /**
       * Génère un nouvel état de plateau aléatoire ET solvable.
       * Cette fonction est essentielle pour la jouabilité du Taquin.
       * @returns {Array<Array<number|string>>} Un nouveau plateau 3x3 solvable.
       */
      function generateSolvableBoard() {
        let shuffledTiles;
        let newBoard;

        // Boucle tant qu'un plateau solvable n'est pas généré
        do {
          // 1. Créer une séquence mélangée de [1, 2, ..., 8, "_"]
          const allTiles = [1, 2, 3, 4, 5, 6, 7, 8, EMPTY_TILE];
          shuffledTiles = [...allTiles].sort(() => Math.random() - 0.5);

          // 2. Convertir la séquence 1D en 2D pour la vérification de solvabilité
          newBoard = [];
          for (let i = 0; i < GRID_SIZE; i++) {
            newBoard.push(
              shuffledTiles.slice(i * GRID_SIZE, (i + 1) * GRID_SIZE)
            );
          }
        } while (!isSolvable(newBoard)); // Recommencer si le plateau n'est pas solvable

        return newBoard;
      }

      /**
       * Fonction principale pour générer un nouveau Taquin aléatoire.
       * Le format de sortie pour la console est conforme à la demande utilisateur.
       */
      function randomTaquin() {
        showMessage("Nouvelle partie démarrée. Bonne chance !", "");
        board = generateSolvableBoard();
        isGameRunning = true;
        renderBoard(board);

        // Affichage du format demandé dans la console
        console.log("Nouveau Taquin généré (solvable) :");
        console.log(JSON.stringify(board, null, 2));

        /*
             Exemple de format de sortie demandé (peut varier) :
             [
               [7, 5, 6],
               [4, 2, 1],
               [3, 8, "_"],
             ]
            */
      }

      /**
       * Affiche le plateau de jeu (la grille) dans l'interface utilisateur.
       */
      function renderBoard(board) {
        const gridElement = document.getElementById("taquin-grid");
        gridElement.innerHTML = ""; // Nettoyer la grille

        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            const value = board[r][c];
            const tile = document.createElement("div");

            tile.className =
              "tile " + (value === EMPTY_TILE ? "tile-empty" : "tile-number");
            tile.textContent = value === EMPTY_TILE ? "" : value;
            tile.setAttribute("data-row", r);
            tile.setAttribute("data-col", c);

            // if (value !== EMPTY_TILE) {
            //   tile.onclick = () => moveTile(r, c);
            // }

            gridElement.appendChild(tile);
          }
        }
      }

      /**
       * Déplace une tuile si elle est adjacente à la case vide.
       * @param {number} r - Ligne de la tuile cliquée.
       * @param {number} c - Colonne de la tuile cliquée.
       */
      function moveTile(r, c) {
        if (!isGameRunning) return;

        // Définir les déplacements possibles (voisins)
        const moves = [
          { dr: 0, dc: 1 }, // Droite
          { dr: 0, dc: -1 }, // Gauche
          { dr: 1, dc: 0 }, // Bas
          { dr: -1, dc: 0 }, // Haut
        ];

        let moved = false;

        for (const move of moves) {
          const emptyR = r + move.dr;
          const emptyC = c + move.dc;

          // Vérifier si le voisin est l'espace vide et s'il est dans la grille
          if (
            emptyR >= 0 &&
            emptyR < GRID_SIZE &&
            emptyC >= 0 &&
            emptyC < GRID_SIZE &&
            board[emptyR][emptyC] === EMPTY_TILE
          ) {
            // Échanger la tuile cliquée avec l'espace vide
            board[emptyR][emptyC] = board[r][c];
            board[r][c] = EMPTY_TILE;
            moved = true;
            break;
          }
        }

        if (moved) {
          renderBoard(board); // Rafraîchir l'affichage
          checkWin(); // Vérifier si le jeu est terminé
        }
      }

      /**
       * Affiche un message à l'utilisateur.
       * @param {string} text - Le message à afficher.
       * @param {string} className - Classe CSS optionnelle (ex: 'win').
       */
      function showMessage(text, className = "") {
        const messageElement = document.getElementById("message");
        messageElement.textContent = text;
        messageElement.className = "";
        if (className) {
          messageElement.classList.add(className);
        }
      }

      // Initialisation au chargement de la page
      window.onload = function () {
        // Démarrer une partie aléatoire au début
        randomTaquin();
      };